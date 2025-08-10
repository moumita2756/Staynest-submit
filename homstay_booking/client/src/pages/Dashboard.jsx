
import { useState, useEffect } from 'react';
import axios from 'axios';
import Admin from './Admin';

const Dashboard = () => {
  const [msg, setMsg] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    axios
      .get('http://localhost:5700/api/auth/dashboard', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      .then((res) => setMsg(res.data.message))
      .catch(() => setMsg('Unauthorized'));

    const email = localStorage.getItem('userEmail');
    setUserEmail(email);
  }, []);

  const isAdmin = userEmail === 'admin@example.com';

  return (
    <div className="container py-5">
      <div
        className="card shadow-lg p-4"
        style={{
          backgroundColor: '#d5e5f7ff', 
          border: '1px solid #afb0b0ff',
          borderRadius: '10px'
        }}
      >
        <h2 className="text-center text-primary mb-3">Welcome to Your Dashboard</h2>
        <p className="text-center text-muted">{msg}</p>

        {isAdmin && (
          <div className="text-center my-4">
            <button
              className={`btn ${showAdmin ? 'btn-danger' : 'btn-success'} px-4 py-2`}
              onClick={() => setShowAdmin(!showAdmin)}
            >
              {showAdmin ? 'Hide Admin Panel' : 'Show Admin Panel'}
            </button>
          </div>
        )}

        {showAdmin && (
          <div className="mt-4">
            <h4 className="text-secondary">Admin Panel</h4>
            <hr />
            <Admin />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
