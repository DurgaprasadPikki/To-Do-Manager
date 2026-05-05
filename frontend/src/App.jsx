import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await axios.get(`${API_URL}/api/tasks`)
      setTasks(response.data)
    } catch (err) {
      setError('Failed to fetch tasks')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Add new task
  const addTask = async (taskTitle) => {
    try {
      setError('')
      const response = await axios.post(`${API_URL}/api/tasks`, {
        title: taskTitle
      })
      setTasks([...tasks, response.data])
    } catch (err) {
      setError('Failed to add task')
      console.error(err)
    }
  }

  // Update task completion status
  const toggleTask = async (taskId, completed) => {
    try {
      setError('')
      const response = await axios.put(`${API_URL}/api/tasks/${taskId}`, {
        completed: !completed
      })
      setTasks(tasks.map(task => task._id === taskId ? response.data : task))
    } catch (err) {
      setError('Failed to update task')
      console.error(err)
    }
  }

  // Delete task
  const deleteTask = async (taskId) => {
    try {
      setError('')
      await axios.delete(`${API_URL}/api/tasks/${taskId}`)
      setTasks(tasks.filter(task => task._id !== taskId))
    } catch (err) {
      setError('Failed to delete task')
      console.error(err)
    }
  }

  // Load tasks on component mount
  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div className="container">
      <h1>📝 To-Do Manager</h1>
      
      {error && <div className="error">{error}</div>}
      
      <TaskForm onAddTask={addTask} />
      
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : (
        <TaskList 
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
    </div>
  )
}

export default App
