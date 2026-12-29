import logging
from threading import Lock

import pymongo
from pymongo import ASCENDING, MongoClient
from pymongo.collection import Collection
from pymongo.errors import PyMongoError

from app.core.config import get_settings

logger = logging.getLogger(__name__)

USERS_COLLECTION = "users"
SERVER_SELECTION_TIMEOUT_MS = 5000
PING_TIMEOUT_SECONDS = 3


class Database:
    def __init__(self) -> None:
        self._client: MongoClient | None = None
        self._indexes_ready = False
        self._lock = Lock()

    def _get_client(self) -> MongoClient:
        with self._lock:
            if self._client is None:
                self._client = MongoClient(
                    get_settings().mongodb_uri,
                    serverSelectionTimeoutMS=SERVER_SELECTION_TIMEOUT_MS,
                    tz_aware=True,
                )
            return self._client

    def connect(self) -> None:
        try:
            self.users()
        except PyMongoError as exc:
            logger.error("MongoDB is unavailable, check MONGODB_URI: %s", exc)
        else:
            logger.info("Connected to MongoDB database '%s'", get_settings().mongodb_db_name)

    def close(self) -> None:
        with self._lock:
            if self._client is not None:
                self._client.close()
            self._client = None
            self._indexes_ready = False

    def ping(self) -> bool:
        try:
            with pymongo.timeout(PING_TIMEOUT_SECONDS):
                self._get_client().admin.command("ping")
        except PyMongoError:
            return False
        return True

    def users(self) -> Collection:
        collection = self._get_client()[get_settings().mongodb_db_name][USERS_COLLECTION]
        if not self._indexes_ready:
            collection.create_index([("email", ASCENDING)], unique=True, name="users_email_unique")
            self._indexes_ready = True
        return collection


database = Database()
