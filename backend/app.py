from flask import Flask, jsonify, request, session
from flask_cors import CORS
import sqlite3
import os
import bcrypt # Import bcrypt

app = Flask(__name__)
CORS(app)
# For a real application, this should be a strong, randomly generated key stored securely (e.g., environment variable).
app.secret_key = 'supersecretkey_for_birla_photography_demo'

BASE_DIR = os.path.dirname(__file__)
DB_PATH = os.path.join(BASE_DIR, "database.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()
    return conn

@app.route("/api/data", methods=["GET"])
def get_data():
    conn = get_db()
    rows = conn.execute("SELECT id, content FROM data").fetchall()
    conn.close()
    return jsonify(rows)

@app.route("/api/data", methods=["POST"])
def add_data():
    content = request.json.get("content")
    if not content:
        return jsonify(success=False, error="Empty content"), 400
    conn = get_db()
    conn.execute("INSERT INTO data (content) VALUES (?)", (content,))
    conn.commit()
    conn.close()
    return jsonify(success=True)

@app.route("/api/auth/signup", methods=["POST"])
def signup():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    
    if not all([username, email, password]):
        return jsonify(message="Missing required fields"), 400

    conn = get_db()
    cursor = conn.cursor()

    # Check if email or username already exists
    cursor.execute("SELECT id FROM users WHERE email = ? OR username = ?", (email, username))
    if cursor.fetchone():
        conn.close()
        return jsonify(message="Email or username already registered"), 409 # Conflict

    # Hash the password
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    try:
        cursor.execute("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
                       (username, email, hashed_password))
        conn.commit()
        conn.close()
        return jsonify(message="User registered successfully"), 201
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify(message="Error registering user. Possible duplicate entry."), 500
    except Exception as e:
        conn.close()
        return jsonify(message=f"An unexpected error occurred: {str(e)}"), 500

@app.route("/api/auth/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not all([email, password]):
        return jsonify(message="Missing required fields"), 400

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id, username, password_hash FROM users WHERE email = ?", (email,))
    user = cursor.fetchone()
    conn.close()

    if user:
        user_id, username, stored_password_hash = user
        # Compare the provided password with the stored hash
        if bcrypt.checkpw(password.encode('utf-8'), stored_password_hash.encode('utf-8')):
            # In a real app, you'd generate a JWT here and send it back.
            # For this simple fix, we'll just return success and the username.
            # The frontend simulation will handle setting localStorage for authToken.
            return jsonify(message="Login successful", username=username, user_id=user_id), 200
        else:
            return jsonify(message="Invalid email or password"), 401
    else:
        return jsonify(message="Invalid email or password"), 401

@app.route("/api/auth/logout", methods=["POST"])
def logout():
    # For a JWT-based system, logout is primarily a client-side action (deleting the token).
    # If using server-side sessions, this would clear the session: session.pop('user_id', None)
    return jsonify(message="Logged out successfully"), 200

@app.route("/api/health")
def health():
    return jsonify(status="ok")

if __name__ == "__main__":
    # Ensure the database and tables are created on startup
    with app.app_context():
        get_db().close() # Just call to ensure tables are created

    app.run(port=5001, debug=True)