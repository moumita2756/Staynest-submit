import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Homestaycard = ({ homestay, showActions = false, onEdit, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className='card h-100'>
      <img src={homestay.imageURL} className='card-img-top' alt='homestay' height='200' />
      <div className='card-body'>
        <h5 className='card-title'>{homestay.name}</h5>
        <p className='card-text'>{homestay.location}</p>
        <p className='card-text'>₹{homestay.pricePerNight} per night</p>
        <button className='btn btn-primary' onClick={() => navigate(`/view/${homestay._id}`)}>View Details</button>

        {showActions && (
          <>
            <button className='btn btn-warning mx-2' onClick={onEdit}>Edit</button>
            <button className='btn btn-danger' onClick={onDelete}>Delete</button>
          </>
        )}
        <button
          className='btn btn-success mx-3'
          onClick={() =>
            navigate('/payment', {
              state: {
                homestayId: homestay._id,
                name: homestay.name,
                price: homestay.pricePerNight,

              },
            })
          }
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default Homestaycard;



