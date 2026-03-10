import React from 'react';

const TaskLists = ({ tasks, setPage, onLogout, onDelete }) => {
  return (
    <div className="container mt-5 px-3">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <h1 className="fw-bold m-0 text-dark">Task List</h1>
              <p className="text-primary fw-bold small m-0">{tasks.length} Tasks Pending</p>
            </div>
            <button onClick={() => setPage('create')} className="btn btn-primary rounded-pill px-4 shadow-sm">+ Add</button>
          </div>

          <div className="list-group shadow-sm rounded-4 border-0 overflow-hidden">
            {tasks && tasks.length > 0 ? tasks.map((t) => (
              <div key={t.id} className="list-group-item d-flex align-items-center justify-content-between py-4 border-0 border-bottom bg-white">
                <div className="d-flex align-items-center">
                  <div className="bg-primary rounded-circle me-3" style={{ width: '10px', height: '10px' }}></div>
                  <span className="fw-semibold text-dark">{t.text}</span>
                </div>
                
                {/* DELETE BUTTON */}
                <button 
                  onClick={() => onDelete(t.id)} 
                  className="btn btn-sm btn-outline-danger border-0 p-2"
                  style={{ cursor: 'pointer', zIndex: 10 }}
                >
                  <span role="img" aria-label="delete">🗑️</span>
                </button>
              </div>
            )) : (
              <div className="bg-white p-5 text-center text-muted italic">
                Your list is empty.
              </div>
            )}
          </div>

          <div className="text-center mt-5">
            <button onClick={onLogout} className="btn btn-outline-danger border-0 btn-sm fw-bold">Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskLists;