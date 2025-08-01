import React, { useState } from 'react';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const ShareRecipe = () => {
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState({
    title: '',
    description: '',
    ingredients: [''],
    instructions: [''],
    prepTime: '',
    cookTime: '',
    servings: '',
    difficulty: 'Easy',
    image: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRecipe(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleArrayInputChange = (index, value, field) => {
    setRecipe(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field) => {
    setRecipe(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (index, field) => {
    setRecipe(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setRecipe(prev => ({
          ...prev,
          image: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create a new recipe object with all necessary fields
    const newRecipe = {
      id: Date.now(), // Use timestamp as unique ID
      title: recipe.title,
      description: recipe.description,
      image: recipe.image || 'https://source.unsplash.com/random/300x200/?food',
      readyInMinutes: parseInt(recipe.prepTime) + parseInt(recipe.cookTime),
      servings: parseInt(recipe.servings),
      difficulty: recipe.difficulty,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      prepTime: parseInt(recipe.prepTime),
      cookTime: parseInt(recipe.cookTime),
      createdAt: new Date().toISOString()
    };

    // Get existing recipes from localStorage
    const existingRecipes = JSON.parse(localStorage.getItem('userRecipes') || '[]');
    
    // Add new recipe to the beginning of the array
    const updatedRecipes = [newRecipe, ...existingRecipes];
    
    // Save updated recipes to localStorage
    localStorage.setItem('userRecipes', JSON.stringify(updatedRecipes));

    // Navigate to recipes page
    navigate('/recipes');
  };

  return (
    <Container className="py-5 mt-5">
      <h2 className="mb-4">Share Your Recipe</h2>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={8}>
            <Form.Group className="mb-3">
              <Form.Label>Recipe Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={recipe.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={recipe.description}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Ingredients</Form.Label>
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="d-flex mb-2">
                  <Form.Control
                    type="text"
                    value={ingredient}
                    onChange={(e) => handleArrayInputChange(index, e.target.value, 'ingredients')}
                    placeholder={`Ingredient ${index + 1}`}
                    required
                  />
                  <Button
                    variant="outline-danger"
                    className="ms-2"
                    onClick={() => removeArrayItem(index, 'ingredients')}
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button
                variant="outline-success"
                onClick={() => addArrayItem('ingredients')}
                className="mt-2"
              >
                Add Ingredient
              </Button>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Instructions</Form.Label>
              {recipe.instructions.map((instruction, index) => (
                <div key={index} className="d-flex mb-2">
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={instruction}
                    onChange={(e) => handleArrayInputChange(index, e.target.value, 'instructions')}
                    placeholder={`Step ${index + 1}`}
                    required
                  />
                  <Button
                    variant="outline-danger"
                    className="ms-2"
                    onClick={() => removeArrayItem(index, 'instructions')}
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button
                variant="outline-success"
                onClick={() => addArrayItem('instructions')}
                className="mt-2"
              >
                Add Step
              </Button>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Recipe Image</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {recipe.image && (
                <img
                  src={recipe.image}
                  alt="Recipe preview"
                  className="mt-2"
                  style={{ maxWidth: '100%', maxHeight: '200px' }}
                />
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Preparation Time (minutes)</Form.Label>
              <Form.Control
                type="number"
                name="prepTime"
                value={recipe.prepTime}
                onChange={handleInputChange}
                required
                min="0"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Cooking Time (minutes)</Form.Label>
              <Form.Control
                type="number"
                name="cookTime"
                value={recipe.cookTime}
                onChange={handleInputChange}
                required
                min="0"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Servings</Form.Label>
              <Form.Control
                type="number"
                name="servings"
                value={recipe.servings}
                onChange={handleInputChange}
                required
                min="1"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Difficulty</Form.Label>
              <Form.Select
                name="difficulty"
                value={recipe.difficulty}
                onChange={handleInputChange}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Button variant="success" type="submit" className="mt-3">
          Share Recipe
        </Button>
      </Form>
    </Container>
  );
};

export default ShareRecipe; 