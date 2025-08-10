import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Homeform = ({ fetchHomestays, selectedHomestay, setSelectedHomestay }) => {
  const [form, setForm] = useState({
    name: '',
    location: '',
    pricePerNight: '',
    description: '',
    imageURL: ''
  });

  useEffect(() => {
    if (selectedHomestay) {
      setForm(selectedHomestay);
    }
  }, [selectedHomestay]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedHomestay) {
        await axios.put(`http://localhost:5700/api/homestays/${selectedHomestay._id}`, form);
        setSelectedHomestay(null);
      } else {
        await axios.post('http://localhost:5700/api/homestays', form);
      }
      setForm({ name: '', location: '', pricePerNight: '', description: '', imageURL: '' });
      fetchHomestays();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className='mb-4 p-3 border rounded'>
      <input type='text' name='name' value={form.name} onChange={handleChange} placeholder='Homestay Name' className='form-control mb-2' required />
      <input type='text' name='location' value={form.location} onChange={handleChange} placeholder='Location' className='form-control mb-2' required />
      <input type='number' name='pricePerNight' value={form.pricePerNight} onChange={handleChange} placeholder='Price' className='form-control mb-2' required />
      <textarea name='description' value={form.description} onChange={handleChange} placeholder='Description' className='form-control mb-2' required></textarea>
      <input type='text' name='imageURL' value={form.imageURL} onChange={handleChange} placeholder='Image URL' className='form-control mb-2' required />
      <button type='submit' className='btn btn-success'>{selectedHomestay ? 'Update' : 'Add'} Homestay</button>
    </form>
  );
};

export default Homeform;
