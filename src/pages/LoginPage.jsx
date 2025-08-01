import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import './LoginPage.css';


const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      try {
        const name = email.split('@')[0];
        const user = { name, email };
        localStorage.setItem('user', JSON.stringify(user));
        
        localStorage.setItem('token', 'dummy-token-' + Date.now());
        
        navigate('/home');
      } catch (err) {
        setError('An error occurred during login');
      } finally {
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <Card className="shadow" style={{ maxWidth: '400px', width: '100%' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-3">
            <img 
              src="/assets/Cookpal 1.svg" 
              alt="Cookpal Logo" 
              style={{ height: '40px' }}
            />
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ borderColor: '#ddd' }}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ borderColor: '#ddd' }}
              />
            </Form.Group>

            <div className="d-flex justify-content-between mb-3">
              <Form.Check type="checkbox" label="Remember me" />
              <Link to="/forgot-password" className="text-decoration-none">Forgot password?</Link>
            </div>

            <Button 
              variant="success" 
              type="submit" 
              className="w-100"
              disabled={isLoading}
              style={{
                backgroundColor: '#4caf50',
                borderColor: '#4caf50',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#43a047';
                e.target.style.borderColor = '#43a047';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#4caf50';
                e.target.style.borderColor = '#4caf50';
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </Form>

         
          <div className="text-center my-3 position-relative">
            <hr />
            <span className="position-absolute top-50 start-50 translate-middle bg-white px-2">OR</span>
          </div>

          <Button 
            variant="outline-danger" 
            className="w-100 d-flex align-items-center justify-content-center mb-3"
          >
            <span className="me-2 fw-bold">G</span> Sign in with Google
          </Button>

          <Button 
            variant="outline-primary" 
            className="w-100 d-flex align-items-center justify-content-center"
          >
            <span className="me-2 fw-bold">f</span> Sign in with Facebook
          </Button>

          <div className="text-center mt-3">
            Don't have an account? <Link to="/signup" className="text-decoration-none">Sign up</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default LoginPage;
