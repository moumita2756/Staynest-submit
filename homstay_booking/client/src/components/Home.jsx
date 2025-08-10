import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import Homestaycard from './Homestaycard';
import { SearchContext } from '../contexts/SearchContext';
import Cardslider from './Cardslider'; 

const Home = () => {
  const [homestays, setHomestays] = useState([]);
  const { searchTerm } = useContext(SearchContext);

  const fetchHomestays = async () => {
    const res = await axios.get('http://localhost:5700/api/homestays');
    setHomestays(res.data);
  };

  useEffect(() => {
    fetchHomestays();
  }, []);

  const filtered = homestays.filter((homestay) =>
    homestay.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    homestay.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='container mt-4'>
    <h2 className='text-center'>All Homestays</h2>
      <div className='row'>
        {filtered.map((homestay) => (
          <div className='col-md-4 mb-4' key={homestay._id}>
            <Homestaycard homestay={homestay} />
          </div>
        ))}
      </div>
        <h3 className='text-center mt-5 mb-3'>Explore More</h3>
        <Cardslider homestays={homestays.slice(0, 3)} />
    </div>
  );
};

export default Home;



