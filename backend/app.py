from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)
CORS(app)

# MongoDB Connection
client = MongoClient("mongodb://localhost:27017/")
db = client["taskDB"]

tasks = db["tasks"]


@app.route("/")
def home():
    return "Task Manager Backend Running"


# GET ALL TASKS
@app.route("/tasks", methods=["GET"])
def get_tasks():

    all_tasks = []

    for task in tasks.find():

        all_tasks.append({
            "id": str(task["_id"]),
            "title": task["title"],
            "status": task["status"]
        })

    return jsonify(all_tasks)


# ADD TASK
@app.route("/tasks", methods=["POST"])
def add_task():

    data = request.json

    tasks.insert_one({
        "title": data["title"],
        "status": "Pending"
    })

    return jsonify({
        "message": "Task Added Successfully"
    })


# UPDATE TASK (EDIT)
@app.route("/tasks/<id>", methods=["PUT"])
def update_task(id):

    data = request.json

    tasks.update_one(
        {"_id": ObjectId(id)},
        {
            "$set": {
                "title": data["title"]
            }
        }
    )

    return jsonify({
        "message": "Task Updated Successfully"
    })


# COMPLETE TASK
@app.route("/tasks/complete/<id>", methods=["PUT"])
def complete_task(id):

    tasks.update_one(
        {"_id": ObjectId(id)},
        {
            "$set": {
                "status": "Completed"
            }
        }
    )

    return jsonify({
        "message": "Task Completed Successfully"
    })


# DELETE TASK
@app.route("/tasks/<id>", methods=["DELETE"])
def delete_task(id):

    tasks.delete_one({
        "_id": ObjectId(id)
    })

    return jsonify({
        "message": "Task Deleted Successfully"
    })


if __name__ == "__main__":
    app.run(debug=True)