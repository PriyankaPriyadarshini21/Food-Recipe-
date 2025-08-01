import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Explore = () => {
  const categories = [
    {
      title: "Popular Recipes",
      description: "Discover what's trending in the cooking world",
      image: "/assets/popular.jpg"
    },
    {
      title: "Seasonal Specials",
      description: "Fresh recipes for the current season",
      image: "/assets/seasonal.jpg"
    },
    {
      title: "Quick & Easy",
      description: "30-minute meals for busy days",
      image: "/assets/quick.jpg"
    },
    {
      title: "Healthy Options",
      description: "Nutritious and delicious recipes",
      image: "/assets/healthy.jpg"
    }
  ];

  const cardStyle = {
    height: '100%',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer'
  };

  const cardHoverStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
  };

  const imageStyle = {
    height: '200px',
    objectFit: 'cover'
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5" style={{ color: '#333', fontWeight: '600' }}>Explore Recipes</h1>
      <Row className="g-4">
        {categories.map((category, index) => (
          <Col key={index} md={6} lg={3}>
            <Card 
              className="h-100 border-0 shadow-sm" 
              style={cardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = cardHoverStyle.transform;
                e.currentTarget.style.boxShadow = cardHoverStyle.boxShadow;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Card.Img 
                variant="top" 
                src={category.image} 
                alt={category.title}
                style={imageStyle}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="mb-3" style={{ color: '#4caf50', fontWeight: '600' }}>
                  {category.title}
                </Card.Title>
                <Card.Text style={{ color: '#666', flex: 1 }}>
                  {category.description}
                </Card.Text>
                <button 
                  className="btn btn-outline-success mt-3"
                  style={{ 
                    borderColor: '#4caf50',
                    color: '#4caf50',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#4caf50';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#4caf50';
                  }}
                >
                  View Recipes
                </button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Explore; 