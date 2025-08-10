
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const hc = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const hs = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5700/api/auth/login', form);
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('userEmail', res.data.user.email);

     
    navigate('/dashboard');
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh' }}
    >
      <form
        onSubmit={hs}
        className="p-4 border rounded shadow"
        style={{ width: '100%', maxWidth: '400px' }}
      >
        <h3 className="text-center mb-4">Login</h3>

        <div className="form-group mb-3">
          <label>Email:</label>
          <input
            type="text"
            name="email"
            placeholder="Enter email..."
            onChange={hc}
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password..."
            onChange={hc}
            className="form-control"
          />
        </div>

        <button type="submit" className="btn btn-danger w-100">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
