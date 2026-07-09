from flask import Blueprint, request, jsonify
from pymongo import MongoClient
import os
import bcrypt
from dotenv import load_dotenv
from models.user_model import UserModel

load_dotenv()

auth_bp = Blueprint("auth", __name__)

# ✅ MongoDB connection
client = MongoClient(os.getenv("MONGO_URI"))
db = client["edureels"]
users_collection = db["users"]


# ==============================
# ✅ SIGNUP ROUTE
# ==============================
@auth_bp.route("/signup", methods=["POST"])
def signup():
    try:
        data = request.json
        print("Signup data:", data)

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        if not name or not email or not password:
            return jsonify({"message": "All fields required"}), 400

        # 🔍 check if user exists
        existing_user = users_collection.find_one({"email": email})
        if existing_user:
            return jsonify({"message": "User already exists"}), 400

        # 🔐 hash password
        hashed_password = bcrypt.hashpw(
            password.encode("utf-8"),
            bcrypt.gensalt()
        ).decode("utf-8")

        # ✅ create user
        new_user = UserModel(name, email, hashed_password)
        result = users_collection.insert_one(new_user.to_dict())

        print("Inserted ID:", result.inserted_id)

        return jsonify({"message": "User registered successfully"}), 201

    except Exception as e:
        print("Signup error:", e)
        return jsonify({"message": "Signup failed"}), 500


# ==============================
# ✅ LOGIN ROUTE
# ==============================
@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        data = request.json
      #  print("Login data:", data)

        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({"message": "Email and password required"}), 400

        # 🔍 find user
        user = users_collection.find_one({"email": email})

        if not user:
            return jsonify({"message": "User not found"}), 404

        # 🔐 check password
        if bcrypt.checkpw(
            password.encode("utf-8"),
            user["password"].encode("utf-8")
        ):
            return jsonify({
                "message": "Login successful",
                "user": {
                    "name": user["name"],
                    "email": user["email"]
                }
            }), 200
        else:
            return jsonify({"message": "Invalid password"}), 401

    except Exception as e:
        print("Login error:", e)
        return jsonify({"message": "Login failed"}), 500