import React from 'react';
import { Container, Accordion, Form, Button } from 'react-bootstrap';


const Help = () => {
  const faqs = [
    {
      question: "How do I create a new recipe?",
      answer: "To create a new recipe, click on the 'Create Recipe' button in the top navigation. Fill in the recipe details, ingredients, and instructions. Don't forget to add photos of your dish!"
    },
    {
      question: "Can I save recipes for later?",
      answer: "Yes! You can save any recipe by clicking the bookmark icon on the recipe page. Find all your saved recipes in the 'My Collections' section."
    },
    {
      question: "How do I share my recipes?",
      answer: "You can share your recipes by clicking the share button on any recipe page. Choose from various sharing options including social media, email, or direct link."
    },
    {
      question: "What if I find an error in a recipe?",
      answer: "If you notice any errors in a recipe, please use the 'Report Issue' button on the recipe page. Our team will review and correct the information."
    }
  ];

  const sectionStyle = {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '2rem',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
  };

  const accordionStyle = {
    '--bs-accordion-btn-bg': '#f8f9fa',
    '--bs-accordion-active-bg': '#e8f5e9',
    '--bs-accordion-active-color': '#4caf50',
    '--bs-accordion-btn-focus-box-shadow': '0 0 0 0.25rem rgba(76, 175, 80, 0.25)'
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5" style={{ color: '#333', fontWeight: '600' }}>Help Center</h1>
      
      {/* FAQ Section */}
      <section className="mb-5" style={sectionStyle}>
        <h2 className="mb-4" style={{ color: '#4caf50', fontWeight: '600' }}>Frequently Asked Questions</h2>
        <Accordion style={accordionStyle}>
          {faqs.map((faq, index) => (
            <Accordion.Item key={index} eventKey={index.toString()}>
              <Accordion.Header style={{ fontWeight: '500' }}>
                {faq.question}
              </Accordion.Header>
              <Accordion.Body style={{ color: '#666' }}>
                {faq.answer}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </section>

      {/* Contact Form */}
      <section style={sectionStyle}>
        <h2 className="mb-4" style={{ color: '#4caf50', fontWeight: '600' }}>Still Need Help?</h2>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: '500' }}>Name</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Enter your name"
              style={{ 
                borderColor: '#ddd',
                '&:focus': {
                  borderColor: '#4caf50',
                  boxShadow: '0 0 0 0.25rem rgba(76, 175, 80, 0.25)'
                }
              }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: '500' }}>Email</Form.Label>
            <Form.Control 
              type="email" 
              placeholder="Enter your email"
              style={{ borderColor: '#ddd' }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label style={{ fontWeight: '500' }}>Message</Form.Label>
            <Form.Control 
              as="textarea" 
              rows={4} 
              placeholder="How can we help you?"
              style={{ borderColor: '#ddd' }}
            />
          </Form.Group>

          <Button 
            variant="success" 
            type="submit"
            style={{
              backgroundColor: '#4caf50',
              borderColor: '#4caf50',
              padding: '0.5rem 2rem',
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
            Send Message
          </Button>
        </Form>
      </section>
    </Container>
  );
};

export default Help; 