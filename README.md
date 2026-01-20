🧑‍💼 Employee Management System

A full-stack Employee Management System built using React.js (Frontend) and Python Flask (Backend) with SQLite database, implementing authentication, CRUD operations, and role-based access.
This project demonstrates real-world enterprise application architecture and workflows.

🚀 Features

🔐 User Authentication (JWT-based Login)

👥 Employee CRUD Operations (Create, Read, Update, Delete)

🔍 Search & Filter Employees

🧠 Role-based access (Admin/User)

💾 Persistent data storage using SQLite

🌐 RESTful API integration

📱 Responsive UI with modern React practices

🛠️ Tech Stack

Frontend

React.js

Axios

HTML5, CSS3

Bootstrap

Backend

Python

Flask

Flask-JWT-Extended

Flask-SQLAlchemy

Flask-CORS

Database

SQLite

Tools

Git & GitHub

VS Code

Postman (API testing)

📂 Project Structure
employee-management-system/
│
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── database.db
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md

▶️ How to Run the Project
Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py


Backend runs on: http://localhost:5000

Frontend
cd frontend
npm install
npm start


Frontend runs on: http://localhost:3000

📌 Future Enhancements

Role-based dashboards

Pagination & sorting

Deployment (Docker / Cloud)

Password reset & email verification

👨‍💻 Author

Pavan Kalyan
Associate Software Engineer | Frontend & Python Enthusiast
🔗 GitHub: https://github.com/PavanKalyan-18
