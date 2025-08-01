import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ActionButtons.css';

const actions = [
  { label: 'Recipes & Menus', color: '#f15a24', path: '/recipes' },
  { label: 'Share your recipe', color: '#c4d600', path: '/share' },
  { label: 'Custom meal plan', color: '#f8a41e', path: '/meal-plan' },
  { label: 'Create grocery list', color: '#f27a1a', path: '/grocery' },
  { label: 'Cooking Tips & Tricks', color: '#78be20', path: '/tips' }
];

const ActionButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="action-buttons-container">
      {actions.map((action, index) => (
        <button
          key={index}
          className="action-button"
          onClick={() => navigate(action.path)}
          style={{
            backgroundColor: action.color,
            color: '#fff',
            fontWeight: 500,
            fontSize: '0.95rem',
            padding: '0.75rem 1.5rem',
            border: 'none',
            borderRadius: '12px',
            minWidth: '250px',
            minHeight: '100px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          {action.label}
          <span style={{ fontSize: '1.2rem', marginLeft: '10px' }}>›</span>
        </button>
      ))}
    </div>
  );
};

export default ActionButtons;
