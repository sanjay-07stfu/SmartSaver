from __future__ import annotations

from collections import OrderedDict
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Generic, TypeVar

T = TypeVar("T")


@dataclass
class CacheEntry(Generic[T]):
    value: T
    expires_at: datetime


class SimpleTTLCache(Generic[T]):
    def __init__(self, max_items: int = 256, ttl_seconds: int = 300) -> None:
        self.max_items = max_items
        self.ttl = timedelta(seconds=ttl_seconds)
        self._items: OrderedDict[str, CacheEntry[T]] = OrderedDict()

    def get(self, key: str) -> T | None:
        entry = self._items.get(key)
        if entry is None:
            return None

        now = datetime.now(timezone.utc)
        if entry.expires_at <= now:
            self._items.pop(key, None)
            return None

        self._items.move_to_end(key)
        return entry.value

    def set(self, key: str, value: T) -> None:
        if key in self._items:
            self._items.move_to_end(key)
        self._items[key] = CacheEntry(value=value, expires_at=datetime.now(timezone.utc) + self.ttl)

        while len(self._items) > self.max_items:
            self._items.popitem(last=False)
