
import React from 'react'
import { Card, Carousel } from 'react-bootstrap'

const Cardslider = ({ homestays }) => {
  return (
    <Carousel>
      {homestays.map((x, index) => (
        <Carousel.Item key={index}>
          <img
            className='d-block w-100'
            src={x.imageURL || "https://via.placeholder.com/800x400?text=No+Image"}
            alt={x.name}
            style={{ height: '700px', objectFit: 'cover' }}
          />
          <Carousel.Caption>
            <Card bg='dark' text='white' style={{ opacity: 0.7 }}>
              <Card.Body>
                <Card.Title>{x.name}</Card.Title>
                <Card.Text>{x.Location}</Card.Text>
              </Card.Body>
            </Card>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default Cardslider;
