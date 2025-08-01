import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, ListGroup, Badge, InputGroup } from 'react-bootstrap';
import { FaPlus, FaTrash, FaCheck, FaUndo, FaShoppingCart, FaFilter } from 'react-icons/fa';
import './GroceryList.css';

const GroceryList = () => {
  const [lists, setLists] = useState(() => {
    const savedLists = localStorage.getItem('groceryLists');
    return savedLists ? JSON.parse(savedLists) : [];
  });
  const [currentList, setCurrentList] = useState(null);
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Other',
    quantity: 1,
    unit: 'pcs'
  });
  const [filter, setFilter] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);

  const categories = [
    'Produce',
    'Dairy',
    'Meat',
    'Bakery',
    'Canned Goods',
    'Frozen',
    'Snacks',
    'Beverages',
    'Household',
    'Other'
  ];

  const units = [
    'pcs',
    'kg',
    'g',
    'l',
    'ml',
    'oz',
    'lb',
    'box',
    'pack'
  ];

  useEffect(() => {
    localStorage.setItem('groceryLists', JSON.stringify(lists));
  }, [lists]);

  const handleCreateList = () => {
    const newList = {
      id: Date.now(),
      name: `Grocery List ${lists.length + 1}`,
      items: [],
      createdAt: new Date().toISOString(),
      completed: false
    };
    setLists([...lists, newList]);
    setCurrentList(newList);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;

    const updatedList = {
      ...currentList,
      items: [
        ...currentList.items,
        {
          id: Date.now(),
          ...newItem,
          completed: false,
          addedAt: new Date().toISOString()
        }
      ]
    };

    setLists(lists.map(list => 
      list.id === currentList.id ? updatedList : list
    ));
    setCurrentList(updatedList);
    setNewItem({
      name: '',
      category: 'Other',
      quantity: 1,
      unit: 'pcs'
    });
  };

  const handleToggleItem = (itemId) => {
    const updatedList = {
      ...currentList,
      items: currentList.items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    };

    setLists(lists.map(list => 
      list.id === currentList.id ? updatedList : list
    ));
    setCurrentList(updatedList);
  };

  const handleDeleteItem = (itemId) => {
    const updatedList = {
      ...currentList,
      items: currentList.items.filter(item => item.id !== itemId)
    };

    setLists(lists.map(list => 
      list.id === currentList.id ? updatedList : list
    ));
    setCurrentList(updatedList);
  };

  const handleDeleteList = (listId) => {
    setLists(lists.filter(list => list.id !== listId));
    if (currentList?.id === listId) {
      setCurrentList(null);
    }
  };

  const handleFilterChange = (category) => {
    setFilter(category);
  };

  const filteredItems = currentList?.items.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'completed') return item.completed;
    if (filter === 'active') return !item.completed;
    return item.category === filter;
  }) || [];

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <Container className="py-5 mt-5">
      <h2 className="mb-4">Grocery Lists</h2>
      <Row>
        <Col md={4}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Your Lists</h5>
                <Button 
                  variant="success" 
                  size="sm"
                  onClick={handleCreateList}
                >
                  <FaPlus className="me-1" /> New List
                </Button>
              </div>
              <ListGroup>
                {lists.map(list => (
                  <ListGroup.Item 
                    key={list.id}
                    action
                    active={currentList?.id === list.id}
                    onClick={() => setCurrentList(list)}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <h6 className="mb-0">{list.name}</h6>
                      <small className="text-muted">
                        {list.items.length} items
                      </small>
                    </div>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteList(list.id);
                      }}
                    >
                      <FaTrash />
                    </Button>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          {currentList ? (
            <>
              <Card className="shadow-sm mb-4">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0">{currentList.name}</h5>
                    <Form.Check
                      type="switch"
                      id="show-completed"
                      label="Show completed"
                      checked={showCompleted}
                      onChange={(e) => setShowCompleted(e.target.checked)}
                    />
                  </div>

                  <div className="mb-3">
                    <div className="d-flex gap-2 flex-wrap">
                      <Button
                        variant={filter === 'all' ? 'primary' : 'outline-primary'}
                        size="sm"
                        onClick={() => handleFilterChange('all')}
                      >
                        All
                      </Button>
                      <Button
                        variant={filter === 'active' ? 'primary' : 'outline-primary'}
                        size="sm"
                        onClick={() => handleFilterChange('active')}
                      >
                        Active
                      </Button>
                      <Button
                        variant={filter === 'completed' ? 'primary' : 'outline-primary'}
                        size="sm"
                        onClick={() => handleFilterChange('completed')}
                      >
                        Completed
                      </Button>
                      {categories.map(category => (
                        <Button
                          key={category}
                          variant={filter === category ? 'primary' : 'outline-primary'}
                          size="sm"
                          onClick={() => handleFilterChange(category)}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Form onSubmit={handleAddItem}>
                    <Row>
                      <Col md={4}>
                        <Form.Group className="mb-3">
                          <Form.Control
                            type="text"
                            placeholder="Item name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={3}>
                        <Form.Group className="mb-3">
                          <Form.Select
                            value={newItem.category}
                            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                          >
                            {categories.map(category => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={2}>
                        <Form.Group className="mb-3">
                          <Form.Control
                            type="number"
                            min="1"
                            value={newItem.quantity}
                            onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={2}>
                        <Form.Group className="mb-3">
                          <Form.Select
                            value={newItem.unit}
                            onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                          >
                            {units.map(unit => (
                              <option key={unit} value={unit}>
                                {unit}
                              </option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      <Col md={1}>
                        <Button type="submit" variant="success" className="w-100">
                          <FaPlus />
                        </Button>
                      </Col>
                    </Row>
                  </Form>

                  {Object.entries(groupedItems).map(([category, items]) => (
                    <div key={category} className="mb-4">
                      <h6 className="text-muted mb-2">{category}</h6>
                      <ListGroup>
                        {items.map(item => (
                          (!item.completed || showCompleted) && (
                            <ListGroup.Item
                              key={item.id}
                              className={`d-flex justify-content-between align-items-center ${item.completed ? 'completed-item' : ''}`}
                            >
                              <div className="d-flex align-items-center">
                                <Form.Check
                                  type="checkbox"
                                  checked={item.completed}
                                  onChange={() => handleToggleItem(item.id)}
                                  className="me-3"
                                />
                                <div>
                                  <span className={item.completed ? 'text-muted text-decoration-line-through' : ''}>
                                    {item.name}
                                  </span>
                                  <small className="text-muted ms-2">
                                    {item.quantity} {item.unit}
                                  </small>
                                </div>
                              </div>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleDeleteItem(item.id)}
                              >
                                <FaTrash />
                              </Button>
                            </ListGroup.Item>
                          )
                        ))}
                      </ListGroup>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </>
          ) : (
            <Card className="shadow-sm">
              <Card.Body className="text-center">
                <FaShoppingCart size={48} className="text-muted mb-3" />
                <h5>No List Selected</h5>
                <p className="text-muted">Create a new list or select an existing one to get started.</p>
                <Button variant="success" onClick={handleCreateList}>
                  <FaPlus className="me-2" /> Create New List
                </Button>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default GroceryList; 