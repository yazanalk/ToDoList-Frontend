function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  return (
    <>
      {tasks.map((task, idx) => (
        <div className="card mt-3" key={idx}>
          <div className="card-body d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={task.completed || false}
                onChange={() => onToggle(task)}
              />
              <div>
                <h5 className="card-title mb-1">{task.title}</h5>
                <p className="card-text mb-0" style={{ whiteSpace: 'pre-line' }}>{task.description}</p>
              </div>
            </div>
            <div>
              <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(task)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default TaskList;