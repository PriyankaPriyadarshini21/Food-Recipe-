import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Modal, ListGroup, Badge } from 'react-bootstrap';
import { FaHeart, FaRegHeart, FaComment, FaRegComment, FaUserCircle, FaTrash, FaEdit } from 'react-icons/fa';
import './RecipeFilterPage.css';

const RecipeFilterPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    cuisine: '',
    diet: '',
    mealType: '',
    maxReadyTime: 60
  });
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [editingComment, setEditingComment] = useState(null);
  const [likedRecipes, setLikedRecipes] = useState(() => {
    const savedLikes = localStorage.getItem('likedRecipes');
    return savedLikes ? JSON.parse(savedLikes) : [];
  });
  const [likeAnimation, setLikeAnimation] = useState(null);

  useEffect(() => {
    localStorage.setItem('likedRecipes', JSON.stringify(likedRecipes));
  }, [likedRecipes]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const filteredRecipes = getFilteredRecipes();
        setRecipes(filteredRecipes);
        setError(null);
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError('Failed to load recipes. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [filters]);

  const getFilteredRecipes = () => {
    const allRecipes = [
      {
        id: 1,
        title: 'Classic Margherita Pizza',
        image: 'https://source.unsplash.com/random/300x200/?pizza',
        readyInMinutes: 30,
        servings: 4,
        cuisine: 'Italian',
        diet: 'Vegetarian',
        mealType: 'Dinner',
        likes: 120,
        comments: [
          { id: 1, user: 'John', text: 'Great recipe! Made it last night.', timestamp: '2024-03-15', avatar: 'https://i.pravatar.cc/150?img=1' },
          { id: 2, user: 'Sarah', text: 'Perfect for family dinner.', timestamp: '2024-03-14', avatar: 'https://i.pravatar.cc/150?img=2' }
        ]
      },
      {
        id: 2,
        title: 'Grilled Chicken Salad',
        image: 'https://source.unsplash.com/random/300x200/?salad',
        readyInMinutes: 25,
        servings: 2,
        cuisine: 'American',
        diet: 'High-Protein',
        mealType: 'Lunch',
        likes: 85,
        comments: [
          { id: 1, user: 'Mike', text: 'Healthy and delicious!', timestamp: '2024-03-15', avatar: 'https://i.pravatar.cc/150?img=3' }
        ]
      },
      {
        id: 3,
        title: 'Vegetable Stir Fry',
        image: 'https://source.unsplash.com/random/300x200/?stirfry',
        readyInMinutes: 20,
        servings: 4,
        cuisine: 'Asian',
        diet: 'Vegan',
        mealType: 'Dinner',
        likes: 95,
        comments: []
      }
    ];

    return allRecipes.filter(recipe => {
      return (
        (!filters.cuisine || recipe.cuisine === filters.cuisine) &&
        (!filters.diet || recipe.diet === filters.diet) &&
        (!filters.mealType || recipe.mealType === filters.mealType) &&
        recipe.readyInMinutes <= filters.maxReadyTime
      );
    });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLike = (recipeId) => {
    setLikeAnimation(recipeId);
    setTimeout(() => setLikeAnimation(null), 1000);

    setLikedRecipes(prev => {
      if (prev.includes(recipeId)) {
        return prev.filter(id => id !== recipeId);
      } else {
        return [...prev, recipeId];
      }
    });

    setRecipes(prev => prev.map(recipe => {
      if (recipe.id === recipeId) {
        return {
          ...recipe,
          likes: likedRecipes.includes(recipeId) ? recipe.likes - 1 : recipe.likes + 1
        };
      }
      return recipe;
    }));
  };

  const handleComment = (recipe) => {
    setSelectedRecipe(recipe);
    setShowCommentModal(true);
    setEditingComment(null);
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: 'You',
      text: newComment,
      timestamp: new Date().toISOString().split('T')[0],
      avatar: 'https://i.pravatar.cc/150?img=4'
    };

    setRecipes(prev => prev.map(recipe => {
      if (recipe.id === selectedRecipe.id) {
        return {
          ...recipe,
          comments: [...recipe.comments, comment]
        };
      }
      return recipe;
    }));

    setNewComment('');
  };

  const handleEditComment = (comment) => {
    setEditingComment(comment);
    setNewComment(comment.text);
  };

  const handleUpdateComment = () => {
    if (!newComment.trim()) return;

    setRecipes(prev => prev.map(recipe => {
      if (recipe.id === selectedRecipe.id) {
        return {
          ...recipe,
          comments: recipe.comments.map(comment => 
            comment.id === editingComment.id 
              ? { ...comment, text: newComment }
              : comment
          )
        };
      }
      return recipe;
    }));

    setNewComment('');
    setEditingComment(null);
  };

  const handleDeleteComment = (commentId) => {
    setRecipes(prev => prev.map(recipe => {
      if (recipe.id === selectedRecipe.id) {
        return {
          ...recipe,
          comments: recipe.comments.filter(comment => comment.id !== commentId)
        };
      }
      return recipe;
    }));
  };

  const handleCloseModal = () => {
    setShowCommentModal(false);
    setNewComment('');
    setEditingComment(null);
  };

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
      <h2 className="mb-4">Recipe Filter</h2>
      <Row>
        <Col md={3}>
          <Card className="shadow-sm">
            <Card.Body>
              <h5 className="mb-4">Filters</h5>
              
              <Form.Group className="mb-3">
                <Form.Label>Cuisine</Form.Label>
                <Form.Select
                  name="cuisine"
                  value={filters.cuisine}
                  onChange={handleFilterChange}
                >
                  <option value="">All Cuisines</option>
                  <option value="Italian">Italian</option>
                  <option value="American">American</option>
                  <option value="Asian">Asian</option>
                  <option value="Mexican">Mexican</option>
                  <option value="Indian">Indian</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Diet</Form.Label>
                <Form.Select
                  name="diet"
                  value={filters.diet}
                  onChange={handleFilterChange}
                >
                  <option value="">All Diets</option>
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Vegan">Vegan</option>
                  <option value="High-Protein">High-Protein</option>
                  <option value="Low-Carb">Low-Carb</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Meal Type</Form.Label>
                <Form.Select
                  name="mealType"
                  value={filters.mealType}
                  onChange={handleFilterChange}
                >
                  <option value="">All Types</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Max Ready Time (minutes)</Form.Label>
                <Form.Range
                  name="maxReadyTime"
                  value={filters.maxReadyTime}
                  onChange={handleFilterChange}
                  min="15"
                  max="120"
                  step="15"
                />
                <div className="text-center">{filters.maxReadyTime} minutes</div>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>

        <Col md={9}>
          <Row>
            {recipes.map((recipe) => (
              <Col key={recipe.id} md={4} className="mb-4">
                <Card className="h-100 shadow-sm recipe-card">
                  <Card.Img 
                    variant="top" 
                    src={recipe.image} 
                    style={{ height: '200px', objectFit: 'cover' }}
                    alt={recipe.title}
                  />
                  <Card.Body>
                    <Card.Title>{recipe.title}</Card.Title>
                    <Card.Text>
                      <div className="d-flex justify-content-between mb-2">
                        <span>⏱️ {recipe.readyInMinutes} mins</span>
                        <span>👥 {recipe.servings} servings</span>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span>🌍 {recipe.cuisine}</span>
                        <span>🥗 {recipe.diet}</span>
                      </div>
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <Button 
                        variant="outline-danger" 
                        className={`like-button ${likeAnimation === recipe.id ? 'animate-like' : ''}`}
                        onClick={() => handleLike(recipe.id)}
                      >
                        {likedRecipes.includes(recipe.id) ? (
                          <FaHeart className="me-2" />
                        ) : (
                          <FaRegHeart className="me-2" />
                        )}
                        <Badge bg="danger" className="like-count">
                          {recipe.likes}
                        </Badge>
                      </Button>
                      <Button 
                        variant="outline-primary" 
                        className="comment-button"
                        onClick={() => handleComment(recipe)}
                      >
                        <FaComment className="me-2" />
                        <Badge bg="primary" className="comment-count">
                          {recipe.comments.length}
                        </Badge>
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>

      {/* Comment Modal */}
      <Modal show={showCommentModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            Comments - {selectedRecipe?.title}
            <Badge bg="primary" className="ms-2">
              {selectedRecipe?.comments.length} comments
            </Badge>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ListGroup className="mb-3">
            {selectedRecipe?.comments.map(comment => (
              <ListGroup.Item key={comment.id} className="comment-item">
                <div className="d-flex align-items-start">
                  <img 
                    src={comment.avatar} 
                    alt={comment.user} 
                    className="rounded-circle me-3"
                    style={{ width: '40px', height: '40px' }}
                  />
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <strong>{comment.user}</strong>
                        <small className="text-muted ms-2">{comment.timestamp}</small>
                      </div>
                      {comment.user === 'You' && (
                        <div>
                          <Button 
                            variant="link" 
                            className="p-0 me-2"
                            onClick={() => handleEditComment(comment)}
                          >
                            <FaEdit />
                          </Button>
                          <Button 
                            variant="link" 
                            className="p-0 text-danger"
                            onClick={() => handleDeleteComment(comment.id)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      )}
                    </div>
                    <p className="mb-0 mt-1">{comment.text}</p>
                  </div>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
          <Form.Group>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder={editingComment ? "Edit your comment..." : "Write a comment..."}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button 
            variant="primary" 
            onClick={editingComment ? handleUpdateComment : handleAddComment}
          >
            {editingComment ? 'Update Comment' : 'Add Comment'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default RecipeFilterPage; 