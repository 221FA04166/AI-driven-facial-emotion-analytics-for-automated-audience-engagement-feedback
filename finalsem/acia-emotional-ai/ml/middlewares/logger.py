from pymongo import MongoClient
from pymongo import ASCENDING
import datetime

client = MongoClient('mongodb://localhost:27017/')
db = client['dev-covniaIo']
log_collection = db['emotional-ai_server_logs']
log_collection.create_index([("timestamp", ASCENDING)])


def log(msg):
    entry = {}
    entry['timestamp'] = datetime.datetime.utcnow()
    entry['msg'] = msg
    log_collection.insert_one(entry)
