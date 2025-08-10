import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Homestaydetails = () => {
  const { id } = useParams();
  const [homestay, setHomestay] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5700/api/homestays/${id}`)
      .then(res => setHomestay(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!homestay) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>{homestay.name}</h2>
      <p><strong>Location:</strong> {homestay.location}</p>
      <p><strong>Price:</strong> ₹{homestay.pricePerNight}</p>
      <p><strong>Description:</strong> {homestay.description}</p>
      <img src={homestay.imageURL} alt={homestay.name} className="img-fluid" />

      
    </div>
  );
};

export default Homestaydetails;

