# 🚀 Advanced Server-Side Functionality

## Cognifyz Technologies - Task 8

### Full Stack Development Internship

---

## 📌 Project Overview

This project was developed as part of the **Cognifyz Technologies Full Stack Development Internship - Task 8**.

The objective of this task is to implement advanced server-side features in a Node.js and Express.js application, including middleware, request logging, background job processing, and server-side caching to improve performance and maintainability.

---

## 🎯 Objectives

- Implement middleware for request processing.
- Perform request logging.
- Execute background tasks automatically.
- Implement server-side caching.
- Build RESTful API endpoints.

---

## 🚀 Features

- ✅ Express.js REST API
- ✅ Custom Logger Middleware
- ✅ Morgan Request Logging
- ✅ Body Parsing Middleware
- ✅ CORS Support
- ✅ Background Job Scheduling using node-cron
- ✅ Server-side Caching using NodeCache
- ✅ CRUD API for Tasks
- ✅ Error Handling
- ✅ JSON Responses

---

## 🛠 Technologies Used

- Node.js
- Express.js
- JavaScript
- Morgan
- Node Cache
- Node Cron
- Dotenv
- CORS

---

## 📂 Project Structure

```
Task8
│
├── app.js
├── package.json
├── .env
│
├── middleware
│     logger.js
│
├── jobs
│     backgroundJob.js
│
├── cache
│     memoryCache.js
│
└── routes
      taskRoutes.js
```

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/cognifyz-task8.git
```

### Navigate to Project Folder

```bash
cd cognifyz-task8
```

### Install Dependencies

```bash
npm install
```

---

## ⚙ Environment Variables

Create a **.env** file in the project root.

```env
PORT=3005
```

---

## ▶ Run the Project

```bash
node app.js
```

Server starts at:

```
http://localhost:3005
```

---

## 📡 API Endpoints

### Home

```
GET /
```

Response

```json
{
  "success": true,
  "message": "🚀 Advanced Server-Side Functionality API",
  "task": "Cognifyz Task 8"
}
```

---

### Get All Tasks

```
GET /api/tasks
```

---

### Get Task by ID

```
GET /api/tasks/:id
```

---

### Add Task

```
POST /api/tasks
```

Request Body

```json
{
  "title": "Complete Task 8",
  "status": "Pending"
}
```

---

### Delete Task

```
DELETE /api/tasks/:id
```

---

## 🔹 Middleware

This project uses several middleware components:

- Express JSON Body Parser
- CORS
- Morgan Request Logger
- Custom Logger Middleware

The middleware records:

- Request Time
- HTTP Method
- URL
- Client IP Address

---

## 🔄 Background Job Processing

The project uses **node-cron** to schedule background jobs.

The scheduler executes automatically every minute and logs the current server time to the console.

This demonstrates background task execution without blocking incoming requests.

---

## ⚡ Server-Side Caching

Caching is implemented using **NodeCache**.

Benefits include:

- Faster API responses
- Reduced server processing
- Better performance
- Automatic cache expiration

Cached data expires after **60 seconds**.

---

## 🧪 Testing

Open your browser or Postman.

Home

```
http://localhost:3005/
```

Get Tasks

```
http://localhost:3005/api/tasks
```

Get Task By ID

```
http://localhost:3005/api/tasks/1
```

---

## 📸 Output

The application demonstrates:

- Middleware Execution
- Request Logging
- Background Job Processing
- Cached API Responses
- CRUD Operations

---

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Express.js Middleware
- REST API Development
- Request Logging
- Background Task Scheduling
- Server-side Caching
- Error Handling
- Backend Architecture
- Performance Optimization

---

## 👨‍💻 Author

**Konchada Rahul**

AI & Data Science Student

Full Stack Development Intern @ Cognifyz Technologies


---

## 📄 License

This project is developed for educational purposes as part of the Cognifyz Technologies Full Stack Development Internship.
