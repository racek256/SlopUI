import asyncio
import json
import logging
from dataclasses import dataclass, field

logger = logging.getLogger(__name__)

@dataclass
class Generation:
    chat_id: str
    status: str # running | done | error 
    events: list[str] = field(default_factory=list)
    subscribers: set = field(default_factory=set)

GENERATIONS: dict[str,Generation] = {}

def publish(gen, event):
    gen.events.append(event)
    for q in gen.subscribers:
        q.put_nowait(event)

DONE = object()

async def event_stream(gen, timeout: float = 20.0, max_duration: float = 600.0):
    import time
    q = asyncio.Queue()
    events_so_far = list(gen.events)
    gen.subscribers.add(q)
    start = time.monotonic()
    try:
        # Pass all existing events
        for e in events_so_far:
            # TODO:: merge compatible events
            yield e 
        # Pass all new events
        while True:
            if time.monotonic() - start > max_duration:
                logger.warning("event_stream max_duration exceeded (chat_id=%s, status=%s)", gen.chat_id, gen.status)
                yield json.dumps({"error": "stream timeout: generation took too long", "type": "StreamTimeout"}) + "\n"
                break
            try:
                e = await asyncio.wait_for(q.get(), timeout=timeout)
            except asyncio.TimeoutError:
                # Heartbeat: keeps proxies / load-balancers / SW from killing
                # an idle-but-alive stream during long tool calls. Frontend
                # splits on '\n' and skips empty lines, so this is a no-op there.
                yield "\n"
                continue
            if e is DONE:
                break
            yield e 
    finally:
        gen.subscribers.discard(q)

