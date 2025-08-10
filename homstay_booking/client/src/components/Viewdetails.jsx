import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Viewdetails = () => {
  const { id } = useParams();
  const [homestay, setHomestay] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`http://localhost:5700/api/homestays/${id}`);
      setHomestay(res.data);
    };
    fetch();
  }, [id]);

  if (!homestay) return <div>Loading...</div>;

  return (
    <div className='container mt-5'>
      <h2>{homestay.name}</h2>
      <img src={homestay.imageURL} alt='homestay' className='img-fluid' />
      <p><strong>Location:</strong> {homestay.location}</p>
      <p><strong>Price:</strong> ₹{homestay.pricePerNight}</p>
      <p><strong>Description:</strong> {homestay.description}</p>
    </div>
  );
};

export default Viewdetails;
