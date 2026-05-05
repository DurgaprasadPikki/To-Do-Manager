# To-Do Manager - React + Flask + MongoDB

A modern full-stack task management application built with React, Flask, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)

## ✨ Features

- ✅ **Add Tasks** - Create new tasks with a simple input form
- 📋 **View Tasks** - Display all tasks in a clean, organized list
- ✔️ **Mark Complete** - Check off tasks when they're done
- ❌ **Delete Tasks** - Remove tasks you no longer need
- 🔄 **Real-time Updates** - Instant UI updates via API calls
- 💾 **Persistent Storage** - Data saved in MongoDB
- 🎨 **Modern UI** - Beautiful, responsive interface with animations
- 🛡️ **Error Handling** - User-friendly error messages

## 🛠️ Technologies

### Frontend

- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling with animations

### Backend

- **Flask** - Python web framework
- **Flask-CORS** - Cross-Origin Resource Sharing
- **PyMongo** - MongoDB driver
- **Python 3.8+**

### Database

- **MongoDB** - NoSQL database for data storage

## 📁 Project Structure

```
To-Do Manager/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── config.py
│   └── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)
- MongoDB (v4.4+)

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Create a virtual environment:**

   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

5. **Create a `.env` file:**

   ```bash
   cp .env.example .env
   ```

   Update the `.env` file with your MongoDB URI:

   ```
   MONGODB_URI=mongodb://localhost:27017/
   DATABASE_NAME=todo_manager
   FLASK_ENV=development
   DEBUG=True
   PORT=5000
   ```

6. **Start the Flask server:**

   ```bash
   python app.py
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📖 Usage

1. **Open the application** in your browser: `http://localhost:3000`

2. **Add a Task:**
   - Type your task in the input field
   - Click the "Add" button or press Enter
   - The task appears in the list

3. **Mark as Complete:**
   - Click the checkbox next to a task
   - The task will be highlighted and struck through

4. **Delete a Task:**
   - Click the "Delete" button on the task
   - The task will be removed from the list

## 🔌 API Endpoints

### GET `/api/tasks`

Retrieve all tasks

**Response:**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Buy groceries",
    "completed": false,
    "createdAt": "2024-05-05T10:30:00Z",
    "updatedAt": "2024-05-05T10:30:00Z"
  }
]
```

### POST `/api/tasks`

Create a new task

**Request Body:**

```json
{
  "title": "Buy groceries"
}
```

**Response:** `201 Created`

### GET `/api/tasks/<id>`

Retrieve a specific task

**Response:** `200 OK`

### PUT `/api/tasks/<id>`

Update a task

**Request Body:**

```json
{
  "completed": true
}
```

**Response:** `200 OK`

### DELETE `/api/tasks/<id>`

Delete a task

**Response:** `200 OK`

### GET `/api/health`

Health check endpoint

**Response:**

```json
{
  "status": "API is running"
}
```

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/
DATABASE_NAME=todo_manager

# Flask
FLASK_ENV=development
DEBUG=True
PORT=5000

# Frontend
VITE_API_URL=http://localhost:5000
```

## 📝 Development Notes

- The frontend proxies API requests to the backend through Vite's dev server
- MongoDB should be running before starting the backend
- Frontend uses React Hooks for state management
- All API responses include proper error handling
- CORS is enabled for local development

## 🚀 Deployment

### Backend (using Heroku or similar)

1. Set environment variables on your hosting platform
2. Install dependencies: `pip install -r requirements.txt`
3. Start the app: `python app.py`

### Frontend (using Netlify, Vercel, or similar)

1. Build the project: `npm run build`
2. Deploy the `dist/` folder
3. Set the API URL environment variable to your backend URL

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Pull requests are welcome! Please feel free to submit a PR for any improvements.

## 📧 Support

For issues or questions, please open an issue in the GitHub repository.
