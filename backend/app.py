from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager, create_access_token,
    jwt_required, get_jwt_identity
)
from datetime import timedelta

app = Flask(__name__)
CORS(app)

# Config
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///employees.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'super-secret-key'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=1)

db = SQLAlchemy(app)
jwt = JWTManager(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True)
    password = db.Column(db.String(50))

class Employee(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    role = db.Column(db.String(100))
    salary = db.Column(db.Integer)

# Create DB
with app.app_context():
    db.create_all()

# Routes
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    user = User(username=data['username'], password=data['password'])
    db.session.add(user)
    db.session.commit()
    return jsonify(msg="User registered")

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(
        username=data['username'],
        password=data['password']
    ).first()

    if not user:
        return jsonify(msg="Invalid credentials"), 401

    token = create_access_token(identity=user.username)
    return jsonify(access_token=token)

@app.route('/employees', methods=['GET'])
@jwt_required()
def get_employees():
    employees = Employee.query.all()
    return jsonify([
        {
            "id": e.id,
            "name": e.name,
            "role": e.role,
            "salary": e.salary
        } for e in employees
    ])

@app.route('/employees', methods=['POST'])
@jwt_required()
def add_employee():
    data = request.json
    emp = Employee(
        name=data['name'],
        role=data['role'],
        salary=data['salary']
    )
    db.session.add(emp)
    db.session.commit()
    return jsonify(msg="Employee added")

@app.route('/employees/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_employee(id):
    emp = Employee.query.get(id)
    db.session.delete(emp)
    db.session.commit()
    return jsonify(msg="Employee deleted")

if __name__ == '__main__':
    app.run(debug=True)
