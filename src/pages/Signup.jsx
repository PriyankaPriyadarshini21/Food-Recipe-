import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Signup.css';
import { Card, Form, Button } from 'react-bootstrap';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }
    
    setTimeout(() => {
      try {
        const user = { name, email };
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', 'dummy-token-' + Date.now());
        navigate('/home');
      } catch (err) {
        setError('An error occurred during signup');
      } finally {
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center py-4 bg-light">
      <Card className="shadow" style={{ maxWidth: '400px', width: '100%' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <img 
              src="/assets/Cookpal 1.svg" 
              alt="Cookpal Logo" 
              style={{ height: '40px' }}
            />
            <h4 className="text-muted mt-3">Create a new account</h4>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label className="fw-semibold">Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ borderColor: '#ddd' }}
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label className="fw-semibold">Email</Form.Label>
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
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ borderColor: '#ddd' }}
              />
            </Form.Group>
            
            <Form.Group className="mb-3" controlId="formConfirmPassword">
              <Form.Label className="fw-semibold">Confirm Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{ borderColor: '#ddd' }}
              />
            </Form.Group>
            
            <Form.Check 
              className="mb-3"
              type="checkbox"
              label="I agree to Terms & Privacy"
            />
            
            <Button 
              variant="success" 
              type="submit" 
              className="w-100 py-2"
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
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          </Form>
          
          <div className="text-center my-3 position-relative">
            <hr />
            <span className="position-absolute top-50 start-50 translate-middle bg-white px-2">OR</span>
          </div>
          
          <div>
            <Button 
              variant="outline-danger" 
              className="w-100 mb-2 d-flex justify-content-center align-items-center"
            >
              <span className="fw-bold me-2">G</span> Sign up with Google
            </Button>
            <Button 
              variant="outline-primary" 
              className="w-100 d-flex justify-content-center align-items-center"
            >
              <span className="fw-bold me-2">f</span> Sign up with Facebook
            </Button>
          </div>
          
          <div className="text-center mt-3">
            Already have an account? <Link to="/" className="text-decoration-none">Sign in</Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Signup;
