import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const RecipesAndMenus = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        // Get user-shared recipes from localStorage
        const userRecipes = JSON.parse(localStorage.getItem('userRecipes') || '[]');

        // Default recipes
        const defaultRecipes = [
          {
            id: 1,
            title: 'Classic Margherita Pizza',
            image: 'https://source.unsplash.com/random/300x200/?pizza',
            readyInMinutes: 30,
            servings: 4,
            difficulty: 'Easy'
          },
          {
            id: 2,
            title: 'Grilled Chicken Salad',
            image: 'https://source.unsplash.com/random/300x200/?salad',
            readyInMinutes: 25,
            servings: 2,
            difficulty: 'Easy'
          },
          {
            id: 3,
            title: 'Chocolate Cake',
            image: 'https://source.unsplash.com/random/300x200/?cake',
            readyInMinutes: 60,
            servings: 8,
            difficulty: 'Medium'
          },
          {
            id: 4,
            title: 'Vegetable Stir Fry',
            image: 'https://source.unsplash.com/random/300x200/?stirfry',
            readyInMinutes: 20,
            servings: 4,
            difficulty: 'Easy'
          },
          {
            id: 5,
            title: 'Beef Steak',
            image: 'https://source.unsplash.com/random/300x200/?steak',
            readyInMinutes: 45,
            servings: 2,
            difficulty: 'Medium'
          },
          {
            id: 6,
            title: 'Pasta Carbonara',
            image: 'https://source.unsplash.com/random/300x200/?pasta',
            readyInMinutes: 35,
            servings: 4,
            difficulty: 'Medium'
          }
        ];

        // Combine user recipes with default recipes
        const allRecipes = [...userRecipes, ...defaultRecipes];
        setRecipes(allRecipes);
        setError(null);
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError('Failed to load recipes. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  if (loading) {
    return (
      <Container className="py-5 mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading recipes...</p>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5 mt-5">
        <div className="text-center text-danger">
          <p>{error}</p>
          <Button variant="primary" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5 mt-5">
      <h2 className="mb-4">Recipes & Menus</h2>
      <Row>
        {recipes.map((recipe) => (
          <Col key={recipe.id} md={4} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={recipe.image} 
                style={{ height: '200px', objectFit: 'cover' }}
                alt={recipe.title}
              />
              <Card.Body>
                <Card.Title>{recipe.title}</Card.Title>
                {recipe.description && (
                  <Card.Text>
                    <p className="text-muted small mb-2">{recipe.description}</p>
                  </Card.Text>
                )}
                <Card.Text>
                  <div className="d-flex justify-content-between mb-2">
                    <span>⏱️ {recipe.readyInMinutes} mins</span>
                    <span>👥 {recipe.servings} servings</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>📊 {recipe.difficulty}</span>
                    <span>⭐ {Math.random().toFixed(1)}</span>
                  </div>
                </Card.Text>
                <Button variant="success" className="w-100">View Recipe</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default RecipesAndMenus; 