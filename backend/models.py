from pymongo import MongoClient
from bson.objectid import ObjectId
from datetime import datetime
from config import MONGODB_URI, DATABASE_NAME, COLLECTION_NAME

# MongoDB Connection
client = MongoClient(MONGODB_URI)
db = client[DATABASE_NAME]
tasks_collection = db[COLLECTION_NAME]

# Create indexes
tasks_collection.create_index('createdAt')
tasks_collection.create_index('completed')


class Task:
    """Task model for MongoDB"""
    
    @staticmethod
    def create(title):
        """Create a new task"""
        task = {
            'title': title,
            'completed': False,
            'createdAt': datetime.utcnow(),
            'updatedAt': datetime.utcnow()
        }
        result = tasks_collection.insert_one(task)
        task['_id'] = str(result.inserted_id)
        return task
    
    @staticmethod
    def get_all():
        """Get all tasks"""
        tasks = []
        for task in tasks_collection.find().sort('createdAt', -1):
            task['_id'] = str(task['_id'])
            tasks.append(task)
        return tasks
    
    @staticmethod
    def get_by_id(task_id):
        """Get task by ID"""
        task = tasks_collection.find_one({'_id': ObjectId(task_id)})
        if task:
            task['_id'] = str(task['_id'])
        return task
    
    @staticmethod
    def update(task_id, **kwargs):
        """Update a task"""
        update_data = {key: value for key, value in kwargs.items() if value is not None}
        update_data['updatedAt'] = datetime.utcnow()
        
        result = tasks_collection.find_one_and_update(
            {'_id': ObjectId(task_id)},
            {'$set': update_data},
            return_document=True
        )
        
        if result:
            result['_id'] = str(result['_id'])
        return result
    
    @staticmethod
    def delete(task_id):
        """Delete a task"""
        result = tasks_collection.delete_one({'_id': ObjectId(task_id)})
        return result.deleted_count > 0
    
    @staticmethod
    def delete_all():
        """Delete all tasks (for testing)"""
        tasks_collection.delete_many({})
