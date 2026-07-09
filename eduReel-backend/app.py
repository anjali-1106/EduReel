from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

from routes.auth_routes import auth_bp
load_dotenv()

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("YOUTUBE_API_KEY")

@app.route("/search")
def search_videos():
    query = request.args.get("q")

    url = "https://www.googleapis.com/youtube/v3/search"

    params = {
        "part": "snippet",
        "q": query,
        "key": API_KEY,
        "maxResults": 6,
        "type": "video"
    }

    response = requests.get(url, params=params)
    return jsonify(response.json())

app.register_blueprint(auth_bp,url_prefix="/api/auth")

if __name__ == "__main__":
    app.run(debug=True)