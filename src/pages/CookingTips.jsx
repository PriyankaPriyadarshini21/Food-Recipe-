import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Accordion, Badge } from 'react-bootstrap';
import { FaLightbulb, FaUtensils, FaClock, FaThermometerHalf, FaBalanceScale } from 'react-icons/fa';
import './CookingTips.css';

const CookingTips = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Tips' },
    { id: 'techniques', label: 'Techniques' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'storage', label: 'Storage' },
    { id: 'safety', label: 'Safety' }
  ];

  const tips = [
    {
      id: 1,
      title: 'Perfect Rice Every Time',
      category: 'techniques',
      content: 'Use the 1:2 ratio (1 cup rice to 2 cups water) and let it rest for 10 minutes after cooking. Never stir while cooking!',
      difficulty: 'Easy',
      icon: <FaUtensils />
    },
    {
      id: 2,
      title: 'Room Temperature Ingredients',
      category: 'ingredients',
      content: 'Always bring eggs and butter to room temperature before baking. This ensures better mixing and consistent results.',
      difficulty: 'Easy',
      icon: <FaThermometerHalf />
    },
    {
      id: 3,
      title: 'Knife Sharpening',
      category: 'equipment',
      content: 'Keep your knives sharp by using a honing steel regularly. A sharp knife is safer than a dull one!',
      difficulty: 'Medium',
      icon: <FaUtensils />
    },
    {
      id: 4,
      title: 'Herb Storage',
      category: 'storage',
      content: 'Store fresh herbs in a glass of water in the refrigerator, covered with a plastic bag. They\'ll stay fresh for up to a week.',
      difficulty: 'Easy',
      icon: <FaClock />
    },
    {
      id: 5,
      title: 'Meat Temperature Guide',
      category: 'safety',
      content: 'Use a meat thermometer: Beef (145°F), Pork (145°F), Chicken (165°F), Fish (145°F).',
      difficulty: 'Medium',
      icon: <FaThermometerHalf />
    },
    {
      id: 6,
      title: 'Measuring Ingredients',
      category: 'techniques',
      content: 'Use a kitchen scale for precise measurements. Volume measurements can vary significantly.',
      difficulty: 'Easy',
      icon: <FaBalanceScale />
    },
    {
      id: 7,
      title: 'Garlic Peeling',
      category: 'techniques',
      content: 'Place garlic cloves in a jar and shake vigorously. The skins will separate easily.',
      difficulty: 'Easy',
      icon: <FaUtensils />
    },
    {
      id: 8,
      title: 'Egg Freshness Test',
      category: 'ingredients',
      content: 'Place eggs in water. Fresh eggs sink, while older eggs float due to air pockets.',
      difficulty: 'Easy',
      icon: <FaThermometerHalf />
    },
    {
      id: 9,
      title: 'Cast Iron Care',
      category: 'equipment',
      content: 'Season your cast iron pan regularly with oil and never wash with soap. Use salt and water for cleaning.',
      difficulty: 'Medium',
      icon: <FaUtensils />
    },
    {
      id: 10,
      title: 'Freezing Herbs',
      category: 'storage',
      content: 'Freeze fresh herbs in olive oil in ice cube trays for easy portioning.',
      difficulty: 'Easy',
      icon: <FaClock />
    },
    {
      id: 11,
      title: 'Cross-Contamination Prevention',
      category: 'safety',
      content: 'Use different cutting boards for raw meat and vegetables. Color-code your boards for easy identification.',
      difficulty: 'Easy',
      icon: <FaUtensils />
    },
    {
      id: 12,
      title: 'Perfect Pasta',
      category: 'techniques',
      content: 'Cook pasta in well-salted water (like the sea) and save some pasta water for sauces.',
      difficulty: 'Easy',
      icon: <FaUtensils />
    }
  ];

  const filteredTips = activeCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === activeCategory);

  return (
    <Container className="py-5 mt-5">
      <h2 className="mb-4">Cooking Tips & Tricks</h2>
      
      {/* Category Filter */}
      <div className="mb-4">
        <div className="d-flex gap-2 flex-wrap">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? 'primary' : 'outline-primary'}
              size="sm"
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tips Grid */}
      <Row>
        {filteredTips.map(tip => (
          <Col key={tip.id} md={6} lg={4} className="mb-4">
            <Card className="h-100 tip-card">
              <Card.Body>
                <div className="d-flex align-items-center mb-3">
                  <div className="tip-icon me-3">
                    {tip.icon}
                  </div>
                  <div>
                    <Card.Title className="mb-1">{tip.title}</Card.Title>
                    <Badge bg="secondary" className="text-capitalize">
                      {tip.category}
                    </Badge>
                  </div>
                </div>
                <Card.Text>{tip.content}</Card.Text>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <Badge bg="info" className="text-capitalize">
                    {tip.difficulty}
                  </Badge>
                  <FaLightbulb className="text-warning" />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Quick Tips Section */}
      <Row className="mt-5">
        <Col>
          <Card className="shadow-sm">
            <Card.Body>
              <h4 className="mb-4">Quick Tips</h4>
              <Accordion>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Essential Kitchen Tools</Accordion.Header>
                  <Accordion.Body>
                    <ul className="list-unstyled">
                      <li>✓ Sharp chef's knife</li>
                      <li>✓ Cutting board</li>
                      <li>✓ Measuring cups and spoons</li>
                      <li>✓ Mixing bowls</li>
                      <li>✓ Wooden spoons</li>
                      <li>✓ Tongs</li>
                      <li>✓ Whisk</li>
                      <li>✓ Spatula</li>
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Common Substitutions</Accordion.Header>
                  <Accordion.Body>
                    <ul className="list-unstyled">
                      <li>• 1 cup buttermilk = 1 cup milk + 1 tbsp vinegar</li>
                      <li>• 1 cup cake flour = 1 cup all-purpose flour - 2 tbsp</li>
                      <li>• 1 tbsp cornstarch = 2 tbsp flour</li>
                      <li>• 1 cup sugar = 3/4 cup honey</li>
                      <li>• 1 egg = 1/4 cup applesauce</li>
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Temperature Guide</Accordion.Header>
                  <Accordion.Body>
                    <ul className="list-unstyled">
                      <li>• Room temperature: 68-72°F (20-22°C)</li>
                      <li>• Refrigerator: 35-40°F (2-4°C)</li>
                      <li>• Freezer: 0°F (-18°C)</li>
                      <li>• Water boils at: 212°F (100°C)</li>
                      <li>• Water simmers at: 180-190°F (82-88°C)</li>
                    </ul>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CookingTips; 