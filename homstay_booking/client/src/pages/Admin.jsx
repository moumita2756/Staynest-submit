import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Homeform from '../components/Homeform';
import Homestaycard from '../components/Homestaycard';

const Admin = () => {
  const [homestays, setHomestays] = useState([]);
  const [selectedHomestay, setSelectedHomestay] = useState(null);

  const fetchHomestays = async () => {
    const res = await axios.get('http://localhost:5700/api/homestays');
    setHomestays(res.data);
  };

  useEffect(() => {
    fetchHomestays();
  }, []);

  const deleteHomestay = async (id) => {
    await axios.delete(`http://localhost:5700/api/homestays/${id}`);
    fetchHomestays();
  };

  return (
    <div>
      <h2 className='text-center mt-3'>Admin Panel</h2>
      <Homeform fetchHomestays={fetchHomestays} selectedHomestay={selectedHomestay} setSelectedHomestay={setSelectedHomestay} />
      <div className='row'>
        {homestays.map((homestay) => (
          <div className='col-md-4 mb-4' key={homestay._id}>
            <Homestaycard
              homestay={homestay}
              showActions={true}
              onEdit={() => setSelectedHomestay(homestay)}
              onDelete={() => deleteHomestay(homestay._id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;

