import React from 'react';

const Login = ({ onLogin }) => {
  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center justify-center">
      <div className="card shadow-lg border-0 rounded-4 p-4 mx-auto" style={{ maxWidth: '400px', width: '90%' }}>
        <div className="card-body text-center">
          <h2 className="fw-bold mb-2">Welcome Back</h2>
          <p className="text-muted mb-4 text-sm">Please enter your credentials</p>
          
          <div className="text-start mb-3">
            <label className="form-label fw-semibold small">Username</label>
            <input type="text" className="form-control form-control-lg rounded-3 fs-6" placeholder="admin_user" />
          </div>
          
          <div className="text-start mb-4">
            <label className="form-label fw-semibold small">Password</label>
            <input type="password" className="form-control form-control-lg rounded-3 fs-6" placeholder="••••••••" />
          </div>
          
          <button onClick={onLogin} className="btn btn-primary btn-lg w-100 rounded-3 fw-bold shadow-sm py-3 transition-all">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;