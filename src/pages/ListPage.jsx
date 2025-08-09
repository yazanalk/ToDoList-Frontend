import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskList from '../components/TaskList';
import axios from 'axios';

function ListPage({ tasks, setTasks }) {
  const API_BASE_URL = 'https://todolist-backend-hudr.onrender.com';

  const navigate = useNavigate();
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const handleDelete = async (task) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/tasks/${task.id}`);
      setTasks(tasks.filter(t => t.id !== task.id));
    } catch (err) {
      alert('Failed to delete task');
    }
  };  

  // Start editing
  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // Save edit
  const handleSave = async (task) => {
    try {
      const updatedTask = { ...task, title: editTitle, description: editDescription };
      await axios.put(`${API_BASE_URL}/api/tasks/${task.id}`, updatedTask);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
      setEditingId(null);
    } catch (err) {
      alert('Failed to update task');
    }
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingId(null);
  };

  // Toggle handler 
  const handleToggle = async (task) => {
    try {
      const updatedTask = { ...task, completed: !task.completed };
      await axios.put(
        `${API_BASE_URL}/api/tasks/${task.id}/complete`,
        { completed: updatedTask.completed }
      );
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (err) {
      alert('Failed to update task status');
    }
};

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Task List</h2>
        {tasks.map(task =>
          editingId === task.id ? (
            <div className="card mt-3" key={task.id}>
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <input
                    type="text"
                    className="form-control mb-2"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                  />
                  <textarea
                    className="form-control"
                    value={editDescription}
                    onChange={e => setEditDescription(e.target.value)}
                  />
                </div>
                <div>
                  <button className="btn btn-success me-2" onClick={() => handleSave(task)}>
                    Save
                  </button>
                  <button className="btn btn-secondary" onClick={handleCancel}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <TaskList
              key={task.id}
              tasks={[task]}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          )
        )}
        <button
          className="btn btn-primary mt-4"
          onClick={() => navigate('/')}
        >
          Add More Tasks
        </button>
      </div>
    </>
  );
}

export default ListPage;