import React from 'react';
import Homeform from './Homeform';
import { useLocation } from 'react-router-dom';

const HomeformWrapper = () => {
  const location = useLocation();
  const homestayToEdit = location.state?.homestay || null;

  return <Homeform homestayToEdit={homestayToEdit} />;
};

export default HomeformWrapper;
