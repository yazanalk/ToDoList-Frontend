
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import ListPage from './pages/ListPage';
import axios from 'axios';

function TaskForm({ onAddTask, taskName, setTaskName, taskDesc, setTaskDesc}) {
  const navigate = useNavigate();
 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskName.trim() && taskDesc.trim()) {
      onAddTask({ title: taskName, description: taskDesc });
      setTaskName('');
      setTaskDesc('');
    }
  };
 


  return (
    <>
      <Navbar />
      <div className="container mt-4">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="taskName" className="form-label">Task Name</label>
          <input
            type="text"
            className="form-control"
            id="taskName"
            value={taskName}
            onChange={e => setTaskName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="taskDesc" className="form-label">Task description</label>
          <textarea
            className="form-control"
            id="taskDesc"
            rows="3"
            value={taskDesc}
            onChange={e => setTaskDesc(e.target.value)}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Add TASK</button>
      </form>
      <div className="d-flex justify-content-center mt-4">
      <button className="btn btn-info" onClick={() => navigate('/list')}>
        Go To List
      </button>
    
      </div>
      </div>
      
     
     
    </>
  );
}

function App() {
  const [taskName, setTaskName] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [tasks, setTasks] = useState([]);

  const API_BASE_URL = 'https://todolist-backend-hudr.onrender.com';
  //http://localhost:8080/api/tasks
  // Fetch tasks from backend and update tasks state
  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/tasks`);
      setTasks(res.data);
    } catch (err) {
      setTasks([{ title: 'Error', description: 'Failed to connect to backend' }]);
    }
  };
  
  // Fetch tasks from backend and update tasks state
  

   useEffect(() => {
    fetchTasks();
  }, []);

   // Add task to backend, then refresh list
  const handleAddTask = async (task) => {
    try {
      await axios.post(`${API_BASE_URL}/api/tasks`, task);
      fetchTasks(); // Refresh tasks from backend
    } catch (err) {
      // Optionally handle error
    }
  };
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <TaskForm
              onAddTask={handleAddTask}
              taskName={taskName}
              setTaskName={setTaskName}
              taskDesc={taskDesc}
              setTaskDesc={setTaskDesc}
             
            />
          }
        />
        <Route path="/list" element={<ListPage tasks={tasks} setTasks={setTasks} />} />
      </Routes>
    </Router>
  );
}

export default App;