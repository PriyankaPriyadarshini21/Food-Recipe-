import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-light py-5 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5> 
                <img
          src="/assets/Cookpal 1.svg"
          alt="Cookpal"
          style={{ height: '30px'}}
        />
        </h5>
            <p>Cookpal is a recipe website with a wide variety of delicious recipes, easy-to-use search function. Join our community and let's cook together!</p>
          </Col>
          <Col md={2}>
            <h6>Company</h6>
            <ul className="list-unstyled">
              <li>Home</li>
              <li>Explore</li>
              <li>About</li>
            </ul>
            </Col>
            <Col md={2}>
            <h6>Resources</h6>
            <ul className="list-unstyled">
              <li>Blog</li>
              <li>Use Cases</li>
              <li>Insights</li>
            </ul>
          </Col>
          <Col md={4}>
            <h6>Subscribe</h6>
            <Form>
              <Form.Control type="email" placeholder="Your Email" />
              <Button className="mt-2" variant="success">Subscribe</Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
