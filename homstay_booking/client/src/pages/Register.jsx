
import { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const hc = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const hs = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5700/api/auth/register', form);
    alert('Registration successful');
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
        <h3 className="text-center mb-4">Register</h3>

        <div className="form-group mb-3">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            placeholder="Enter name..."
            onChange={hc}
            className="form-control"
          />
        </div>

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
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
