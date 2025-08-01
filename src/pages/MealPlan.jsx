import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, ListGroup, Spinner, Modal, Badge, ProgressBar, Alert } from 'react-bootstrap';
import { FaUtensils, FaAppleAlt, FaDrumstickBite, FaLeaf, FaHeart, FaShoppingCart, FaBook, FaRegHeart, FaShare, FaChartLine, FaWeight, FaRunning, FaFilePdf, FaChartBar } from 'react-icons/fa';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import './MealPlan.css';

// Define mealOptions outside the component to make it accessible throughout
const mealOptions = {
  vegetarian: {
    breakfast: [
      { 
        name: 'Greek Yogurt Parfait',
        calories: 350,
        protein: 15,
        carbs: 45,
        fat: 12,
        recipe: '/recipes/greek-yogurt-parfait',
        ingredients: ['Greek yogurt', 'Granola', 'Honey', 'Mixed berries']
      },
      { name: 'Vegetable Omelette', calories: 300, protein: 20, carbs: 10, fat: 18 },
      { name: 'Avocado Toast', calories: 320, protein: 8, carbs: 35, fat: 16 }
    ],
    lunch: [
      { name: 'Mediterranean Bowl', calories: 450, protein: 18, carbs: 55, fat: 20 },
      { name: 'Quinoa Salad', calories: 380, protein: 12, carbs: 45, fat: 15 },
      { name: 'Vegetable Stir-Fry', calories: 400, protein: 15, carbs: 50, fat: 18 }
    ],
    dinner: [
      { name: 'Lentil Curry', calories: 420, protein: 20, carbs: 60, fat: 12 },
      { name: 'Stuffed Bell Peppers', calories: 380, protein: 15, carbs: 45, fat: 16 },
      { name: 'Vegetable Pasta', calories: 450, protein: 12, carbs: 65, fat: 15 }
    ],
    snacks: [
      { name: 'Hummus with Vegetables', calories: 200, protein: 8, carbs: 20, fat: 10 },
      { name: 'Mixed Nuts', calories: 160, protein: 6, carbs: 8, fat: 14 },
      { name: 'Fruit Smoothie', calories: 180, protein: 5, carbs: 30, fat: 4 }
    ]
  },
  vegan: {
    breakfast: [
      { name: 'Tofu Scramble', calories: 280, protein: 18, carbs: 15, fat: 16 },
      { name: 'Overnight Oats', calories: 320, protein: 10, carbs: 45, fat: 12 },
      { name: 'Smoothie Bowl', calories: 300, protein: 8, carbs: 40, fat: 10 }
    ],
    lunch: [
      { name: 'Chickpea Buddha Bowl', calories: 420, protein: 20, carbs: 50, fat: 18 },
      { name: 'Vegan Wrap', calories: 380, protein: 15, carbs: 45, fat: 16 },
      { name: 'Tempeh Stir-Fry', calories: 400, protein: 22, carbs: 40, fat: 20 }
    ],
    dinner: [
      { name: 'Vegan Curry', calories: 450, protein: 18, carbs: 55, fat: 20 },
      { name: 'Mushroom Risotto', calories: 420, protein: 12, carbs: 60, fat: 18 },
      { name: 'Vegan Tacos', calories: 380, protein: 15, carbs: 45, fat: 16 }
    ],
    snacks: [
      { name: 'Edamame', calories: 120, protein: 10, carbs: 8, fat: 5 },
      { name: 'Vegan Energy Balls', calories: 150, protein: 5, carbs: 20, fat: 8 },
      { name: 'Fresh Fruit', calories: 100, protein: 1, carbs: 25, fat: 0 }
    ]
  },
  'gluten-free': {
    breakfast: [
      { name: 'Gluten-Free Pancakes', calories: 350, protein: 12, carbs: 40, fat: 16 },
      { name: 'Quinoa Breakfast Bowl', calories: 320, protein: 15, carbs: 35, fat: 14 },
      { name: 'Egg and Avocado', calories: 300, protein: 18, carbs: 10, fat: 20 }
    ],
    lunch: [
      { name: 'Rice Bowl', calories: 420, protein: 20, carbs: 45, fat: 18 },
      { name: 'Gluten-Free Wrap', calories: 380, protein: 15, carbs: 40, fat: 16 },
      { name: 'Salad with Quinoa', calories: 350, protein: 12, carbs: 35, fat: 15 }
    ],
    dinner: [
      { name: 'Gluten-Free Pasta', calories: 450, protein: 18, carbs: 50, fat: 20 },
      { name: 'Stir-Fry with Rice', calories: 420, protein: 20, carbs: 45, fat: 18 },
      { name: 'Baked Fish with Vegetables', calories: 380, protein: 25, carbs: 15, fat: 20 }
    ],
    snacks: [
      { name: 'Rice Cakes with Nut Butter', calories: 180, protein: 6, carbs: 20, fat: 10 },
      { name: 'Gluten-Free Granola', calories: 160, protein: 5, carbs: 25, fat: 8 },
      { name: 'Fresh Fruit', calories: 100, protein: 1, carbs: 25, fat: 0 }
    ]
  },
  'low-carb': {
    breakfast: [
      { name: 'Eggs and Avocado', calories: 350, protein: 20, carbs: 8, fat: 25 },
      { name: 'Greek Yogurt with Berries', calories: 280, protein: 18, carbs: 12, fat: 16 },
      { name: 'Protein Smoothie', calories: 300, protein: 25, carbs: 10, fat: 18 }
    ],
    lunch: [
      { name: 'Chicken Salad', calories: 380, protein: 30, carbs: 8, fat: 25 },
      { name: 'Tuna Lettuce Wraps', calories: 320, protein: 25, carbs: 5, fat: 20 },
      { name: 'Cauliflower Rice Bowl', calories: 350, protein: 22, carbs: 12, fat: 22 }
    ],
    dinner: [
      { name: 'Grilled Salmon', calories: 420, protein: 35, carbs: 5, fat: 28 },
      { name: 'Steak with Vegetables', calories: 450, protein: 40, carbs: 8, fat: 30 },
      { name: 'Chicken Stir-Fry', calories: 380, protein: 32, carbs: 10, fat: 22 }
    ],
    snacks: [
      { name: 'Cheese and Nuts', calories: 200, protein: 10, carbs: 5, fat: 18 },
      { name: 'Hard-Boiled Eggs', calories: 150, protein: 12, carbs: 1, fat: 10 },
      { name: 'Celery with Nut Butter', calories: 120, protein: 4, carbs: 6, fat: 10 }
    ]
  }
};

const MealPlan = () => {
  const [preferences, setPreferences] = useState({
    dietaryRestrictions: [],
    mealTypes: [],
    calories: 2000,
    mealsPerDay: 3,
    cookingTime: 'medium',
    spiceLevel: 'medium',
    cuisine: [],
    allergies: [],
    fitnessGoal: '',
    activityLevel: 'moderate'
  });

  const [nutritionalGoals, setNutritionalGoals] = useState({
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  });

  const [goalProgress, setGoalProgress] = useState({
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    sodium: 0
  });

  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showShoppingList, setShowShoppingList] = useState(false);
  const [shoppingList, setShoppingList] = useState([]);
  const [favoritePlans, setFavoritePlans] = useState([]);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareLink, setShareLink] = useState('');

  const [weeklyProgress, setWeeklyProgress] = useState({
    calories: [],
    protein: [],
    carbs: [],
    fat: [],
    adherence: 0
  });

  const [showProgressModal, setShowProgressModal] = useState(false);

  // Load favorite plans from localStorage
  useEffect(() => {
    const savedPlans = localStorage.getItem('favoriteMealPlans');
    if (savedPlans) {
      setFavoritePlans(JSON.parse(savedPlans));
    }
  }, []);

  const dietaryOptions = [
    { id: 'vegetarian', label: 'Vegetarian', icon: <FaLeaf /> },
    { id: 'vegan', label: 'Vegan', icon: <FaLeaf /> },
    { id: 'gluten-free', label: 'Gluten-Free', icon: <FaAppleAlt /> },
    { id: 'dairy-free', label: 'Dairy-Free', icon: <FaAppleAlt /> },
    { id: 'low-carb', label: 'Low-Carb', icon: <FaDrumstickBite /> },
    { id: 'keto', label: 'Keto', icon: <FaDrumstickBite /> },
    { id: 'paleo', label: 'Paleo', icon: <FaDrumstickBite /> },
    { id: 'mediterranean', label: 'Mediterranean', icon: <FaAppleAlt /> },
    { id: 'pescatarian', label: 'Pescatarian', icon: <FaDrumstickBite /> },
    { id: 'halal', label: 'Halal', icon: <FaDrumstickBite /> }
  ];

  const mealTypes = [
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'dinner', label: 'Dinner' },
    { id: 'snacks', label: 'Snacks' }
  ];

  const cookingTimeOptions = [
    { id: 'quick', label: 'Quick (15-30 mins)' },
    { id: 'medium', label: 'Medium (30-60 mins)' },
    { id: 'long', label: 'Long (60+ mins)' }
  ];

  const spiceLevelOptions = [
    { id: 'mild', label: 'Mild' },
    { id: 'medium', label: 'Medium' },
    { id: 'spicy', label: 'Spicy' },
    { id: 'very-spicy', label: 'Very Spicy' }
  ];

  const cuisineOptions = [
    { id: 'italian', label: 'Italian' },
    { id: 'mexican', label: 'Mexican' },
    { id: 'asian', label: 'Asian' },
    { id: 'indian', label: 'Indian' },
    { id: 'mediterranean', label: 'Mediterranean' },
    { id: 'american', label: 'American' }
  ];

  const fitnessGoalOptions = [
    { id: 'weight-loss', label: 'Weight Loss', icon: <FaWeight /> },
    { id: 'muscle-gain', label: 'Muscle Gain', icon: <FaDrumstickBite /> },
    { id: 'maintenance', label: 'Maintenance', icon: <FaChartLine /> },
    { id: 'endurance', label: 'Endurance', icon: <FaRunning /> }
  ];

  const activityLevelOptions = [
    { id: 'sedentary', label: 'Sedentary' },
    { id: 'light', label: 'Lightly Active' },
    { id: 'moderate', label: 'Moderately Active' },
    { id: 'very', label: 'Very Active' },
    { id: 'extra', label: 'Extra Active' }
  ];

  const commonAllergies = [
    'Peanuts',
    'Tree Nuts',
    'Milk',
    'Eggs',
    'Soy',
    'Wheat',
    'Fish',
    'Shellfish'
  ];

  useEffect(() => {
    // Calculate nutritional goals based on preferences
    const calculateNutritionalGoals = () => {
      const baseCalories = preferences.calories;
      const goals = {
        protein: Math.round(baseCalories * 0.3 / 4), // 30% of calories from protein
        carbs: Math.round(baseCalories * 0.45 / 4), // 45% of calories from carbs
        fat: Math.round(baseCalories * 0.25 / 9), // 25% of calories from fat
        fiber: Math.round(baseCalories / 100), // 1g fiber per 100 calories
        sugar: Math.round(baseCalories * 0.1 / 4), // 10% of calories from sugar
        sodium: 2300 // Standard daily sodium limit
      };
      setNutritionalGoals(goals);
    };

    calculateNutritionalGoals();
  }, [preferences.calories]);

  const handlePreferenceChange = (type, value) => {
    setPreferences(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const generatePlanBasedOnPreferences = () => {
    const plan = {
      id: Date.now(),
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      dailyMeals: [],
      preferences: { ...preferences }
    };

    // Get the primary dietary restriction
    const primaryDiet = preferences.dietaryRestrictions[0] || 'balanced';
    const availableMeals = mealOptions[primaryDiet] || mealOptions.vegetarian;

    // Generate meals for each day
    for (let day = 1; day <= 7; day++) {
      const dailyMeal = {
        day,
        meals: []
      };

      // Add selected meal types
      preferences.mealTypes.forEach(mealType => {
        if (availableMeals[mealType]) {
          const mealOptions = availableMeals[mealType];
          const randomMeal = mealOptions[Math.floor(Math.random() * mealOptions.length)];
          dailyMeal.meals.push({
            type: mealType,
            ...randomMeal
          });

          // Update totals
          plan.totalCalories += randomMeal.calories;
          plan.totalProtein += randomMeal.protein;
          plan.totalCarbs += randomMeal.carbs;
          plan.totalFat += randomMeal.fat;
        }
      });

      plan.dailyMeals.push(dailyMeal);
    }

    // Calculate averages
    plan.totalCalories = Math.round(plan.totalCalories / 7);
    plan.totalProtein = Math.round(plan.totalProtein / 7);
    plan.totalCarbs = Math.round(plan.totalCarbs / 7);
    plan.totalFat = Math.round(plan.totalFat / 7);

    return plan;
  };

  const generateMealPlan = () => {
    setLoading(true);
    setTimeout(() => {
      const plan = generatePlanBasedOnPreferences();
      setGeneratedPlan(plan);
      setLoading(false);
    }, 1000);
  };

  const toggleFavorite = (plan) => {
    const isFavorite = favoritePlans.some(p => p.id === plan.id);
    let updatedFavorites;
    
    if (isFavorite) {
      updatedFavorites = favoritePlans.filter(p => p.id !== plan.id);
    } else {
      updatedFavorites = [...favoritePlans, plan];
    }
    
    setFavoritePlans(updatedFavorites);
    localStorage.setItem('favoriteMealPlans', JSON.stringify(updatedFavorites));
  };

  const generateShoppingList = () => {
    if (!generatedPlan) return;

    const ingredients = new Set();
    generatedPlan.dailyMeals.forEach(day => {
      day.meals.forEach(meal => {
        const mealData = mealOptions[preferences.dietaryRestrictions[0]]?.[meal.type]?.find(m => m.name === meal.name);
        if (mealData?.ingredients) {
          mealData.ingredients.forEach(ingredient => ingredients.add(ingredient));
        }
      });
    });

    setShoppingList(Array.from(ingredients));
    setShowShoppingList(true);
  };

  const viewRecipe = (meal) => {
    const mealData = mealOptions[preferences.dietaryRestrictions[0]]?.[meal.type]?.find(m => m.name === meal.name);
    if (mealData?.recipe) {
      setSelectedRecipe(mealData);
      setShowRecipeModal(true);
    }
  };

  const generateShareLink = () => {
    const planData = {
      preferences,
      generatedPlan,
      timestamp: new Date().toISOString()
    };
    const encodedData = btoa(JSON.stringify(planData));
    const link = `${window.location.origin}/meal-plan-share/${encodedData}`;
    setShareLink(link);
    setShowShareModal(true);
  };

  const generateWeeklyProgress = () => {
    if (!generatedPlan) return;

    const progress = {
      calories: [],
      protein: [],
      carbs: [],
      fat: [],
      adherence: 0
    };

    // Calculate daily progress
    generatedPlan.dailyMeals.forEach(day => {
      const dailyTotals = day.meals.reduce((acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat
      }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

      progress.calories.push(dailyTotals.calories);
      progress.protein.push(dailyTotals.protein);
      progress.carbs.push(dailyTotals.carbs);
      progress.fat.push(dailyTotals.fat);
    });

    // Calculate adherence (percentage of meals that match preferences)
    const totalMeals = generatedPlan.dailyMeals.reduce((acc, day) => acc + day.meals.length, 0);
    const matchingMeals = generatedPlan.dailyMeals.reduce((acc, day) => {
      return acc + day.meals.filter(meal => {
        const mealData = mealOptions[preferences.dietaryRestrictions[0]]?.[meal.type]?.find(m => m.name === meal.name);
        return mealData !== undefined;
      }).length;
    }, 0);

    progress.adherence = Math.round((matchingMeals / totalMeals) * 100);
    setWeeklyProgress(progress);
    setShowProgressModal(true);
  };

  const exportToPDF = () => {
    if (!generatedPlan) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Title
    doc.setFontSize(20);
    doc.text('7-Day Meal Plan', pageWidth / 2, 20, { align: 'center' });
    
    // Preferences
    doc.setFontSize(12);
    doc.text('Your Preferences:', 20, 40);
    doc.setFontSize(10);
    doc.text(`Dietary Restrictions: ${preferences.dietaryRestrictions.join(', ')}`, 20, 50);
    doc.text(`Calorie Target: ${preferences.calories}`, 20, 60);
    
    // Nutritional Summary
    doc.setFontSize(12);
    doc.text('Nutritional Summary:', 20, 80);
    doc.setFontSize(10);
    doc.text(`Daily Calories: ${generatedPlan.totalCalories}`, 20, 90);
    doc.text(`Protein: ${generatedPlan.totalProtein}g`, 20, 100);
    doc.text(`Carbs: ${generatedPlan.totalCarbs}g`, 20, 110);
    doc.text(`Fat: ${generatedPlan.totalFat}g`, 20, 120);
    
    // Meal Plan Table
    const tableData = generatedPlan.dailyMeals.flatMap(day => 
      day.meals.map(meal => [
        `Day ${day.day}`,
        meal.type,
        meal.name,
        `${meal.calories} cal`,
        `${meal.protein}g`,
        `${meal.carbs}g`,
        `${meal.fat}g`
      ])
    );
    
    doc.autoTable({
      startY: 140,
      head: [['Day', 'Meal Type', 'Meal', 'Calories', 'Protein', 'Carbs', 'Fat']],
      body: tableData,
      theme: 'grid',
      styles: { fontSize: 8 },
      headStyles: { fillColor: [13, 110, 253] }
    });
    
    // Save the PDF
    doc.save('meal-plan.pdf');
  };

  return (
    <Container className="py-5 mt-5">
      <h2 className="mb-4">Create Your Custom Meal Plan</h2>
      
      <Row>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <h4 className="mb-4">Your Preferences</h4>
              
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label>Dietary Restrictions</Form.Label>
                  {dietaryOptions.map(option => (
                    <Form.Check
                      key={option.id}
                      type="checkbox"
                      id={option.id}
                      label={
                        <span>
                          {option.icon} {option.label}
                        </span>
                      }
                      checked={preferences.dietaryRestrictions.includes(option.id)}
                      onChange={(e) => {
                        const newRestrictions = e.target.checked
                          ? [...preferences.dietaryRestrictions, option.id]
                          : preferences.dietaryRestrictions.filter(id => id !== option.id);
                        handlePreferenceChange('dietaryRestrictions', newRestrictions);
                      }}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Meal Types</Form.Label>
                  {mealTypes.map(type => (
                    <Form.Check
                      key={type.id}
                      type="checkbox"
                      id={type.id}
                      label={type.label}
                      checked={preferences.mealTypes.includes(type.id)}
                      onChange={(e) => {
                        const newTypes = e.target.checked
                          ? [...preferences.mealTypes, type.id]
                          : preferences.mealTypes.filter(id => id !== type.id);
                        handlePreferenceChange('mealTypes', newTypes);
                      }}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Fitness Goal</Form.Label>
                  {fitnessGoalOptions.map(option => (
                    <Form.Check
                      key={option.id}
                      type="radio"
                      id={option.id}
                      label={
                        <span>
                          {option.icon} {option.label}
                        </span>
                      }
                      checked={preferences.fitnessGoal === option.id}
                      onChange={() => handlePreferenceChange('fitnessGoal', option.id)}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Activity Level</Form.Label>
                  <Form.Select
                    value={preferences.activityLevel}
                    onChange={(e) => handlePreferenceChange('activityLevel', e.target.value)}
                  >
                    {activityLevelOptions.map(option => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Cooking Time Preference</Form.Label>
                  {cookingTimeOptions.map(option => (
                    <Form.Check
                      key={option.id}
                      type="radio"
                      id={option.id}
                      label={option.label}
                      checked={preferences.cookingTime === option.id}
                      onChange={() => handlePreferenceChange('cookingTime', option.id)}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Spice Level</Form.Label>
                  {spiceLevelOptions.map(option => (
                    <Form.Check
                      key={option.id}
                      type="radio"
                      id={option.id}
                      label={option.label}
                      checked={preferences.spiceLevel === option.id}
                      onChange={() => handlePreferenceChange('spiceLevel', option.id)}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Cuisine Preferences</Form.Label>
                  {cuisineOptions.map(option => (
                    <Form.Check
                      key={option.id}
                      type="checkbox"
                      id={option.id}
                      label={option.label}
                      checked={preferences.cuisine.includes(option.id)}
                      onChange={(e) => {
                        const newCuisine = e.target.checked
                          ? [...preferences.cuisine, option.id]
                          : preferences.cuisine.filter(id => id !== option.id);
                        handlePreferenceChange('cuisine', newCuisine);
                      }}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Allergies</Form.Label>
                  {commonAllergies.map(allergy => (
                    <Form.Check
                      key={allergy}
                      type="checkbox"
                      id={allergy}
                      label={allergy}
                      checked={preferences.allergies.includes(allergy)}
                      onChange={(e) => {
                        const newAllergies = e.target.checked
                          ? [...preferences.allergies, allergy]
                          : preferences.allergies.filter(a => a !== allergy);
                        handlePreferenceChange('allergies', newAllergies);
                      }}
                    />
                  ))}
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Daily Calorie Target</Form.Label>
                  <Form.Range
                    min="1200"
                    max="3000"
                    step="100"
                    value={preferences.calories}
                    onChange={(e) => handlePreferenceChange('calories', parseInt(e.target.value))}
                  />
                  <div className="text-center">{preferences.calories} calories</div>
                </Form.Group>

                <Button 
                  variant="primary" 
                  className="w-100"
                  onClick={generateMealPlan}
                  disabled={loading || preferences.mealTypes.length === 0}
                >
                  {loading ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                        className="me-2"
                      />
                      Generating Plan...
                    </>
                  ) : (
                    'Generate Meal Plan'
                  )}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          {generatedPlan && (
            <Card className="shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">Your 7-Day Meal Plan</h4>
                  <div>
                    <Button
                      variant="outline-primary"
                      className="me-2"
                      onClick={() => toggleFavorite(generatedPlan)}
                    >
                      {favoritePlans.some(p => p.id === generatedPlan.id) ? (
                        <FaHeart className="text-danger" />
                      ) : (
                        <FaRegHeart />
                      )}
                    </Button>
                    <Button
                      variant="outline-primary"
                      className="me-2"
                      onClick={generateShoppingList}
                    >
                      <FaShoppingCart /> Shopping List
                    </Button>
                    <Button
                      variant="outline-primary"
                      className="me-2"
                      onClick={generateWeeklyProgress}
                    >
                      <FaChartBar /> Progress
                    </Button>
                    <Button
                      variant="outline-primary"
                      className="me-2"
                      onClick={exportToPDF}
                    >
                      <FaFilePdf /> Export PDF
                    </Button>
                    <Button
                      variant="outline-primary"
                      onClick={generateShareLink}
                    >
                      <FaShare /> Share Plan
                    </Button>
                  </div>
                </div>
                
                <div className="nutrition-summary mb-4">
                  <Row>
                    <Col>
                      <div className="text-center">
                        <h5>Calories</h5>
                        <p className="mb-0">{generatedPlan.totalCalories}</p>
                      </div>
                    </Col>
                    <Col>
                      <div className="text-center">
                        <h5>Protein</h5>
                        <p className="mb-0">{generatedPlan.totalProtein}g</p>
                      </div>
                    </Col>
                    <Col>
                      <div className="text-center">
                        <h5>Carbs</h5>
                        <p className="mb-0">{generatedPlan.totalCarbs}g</p>
                      </div>
                    </Col>
                    <Col>
                      <div className="text-center">
                        <h5>Fat</h5>
                        <p className="mb-0">{generatedPlan.totalFat}g</p>
                      </div>
                    </Col>
                  </Row>
                </div>

                <ListGroup>
                  {generatedPlan.dailyMeals.map(day => (
                    <ListGroup.Item key={day.day}>
                      <h5 className="mb-3">Day {day.day}</h5>
                      {day.meals.map((meal, index) => (
                        <div key={index} className="meal-item mb-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <h6 className="mb-1 text-capitalize">{meal.type}</h6>
                              <p className="mb-0">
                                {meal.name}
                                <Button
                                  variant="link"
                                  className="p-0 ms-2"
                                  onClick={() => viewRecipe(meal)}
                                >
                                  <FaBook />
                                </Button>
                              </p>
                            </div>
                            <div className="text-end">
                              <small className="text-muted">
                                {meal.calories} cal | P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fat}g
                              </small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>

      {/* Shopping List Modal */}
      <Modal show={showShoppingList} onHide={() => setShowShoppingList(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Shopping List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ListGroup>
            {shoppingList.map((item, index) => (
              <ListGroup.Item key={index}>
                <Form.Check
                  type="checkbox"
                  label={item}
                  id={`shopping-item-${index}`}
                />
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowShoppingList(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => window.print()}>
            Print List
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Recipe Modal */}
      <Modal show={showRecipeModal} onHide={() => setShowRecipeModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{selectedRecipe?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedRecipe && (
            <>
              <h6>Ingredients:</h6>
              <ul>
                {selectedRecipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
              <div className="text-center mt-3">
                <Button
                  variant="primary"
                  href={selectedRecipe.recipe}
                  target="_blank"
                >
                  View Full Recipe
                </Button>
              </div>
            </>
          )}
        </Modal.Body>
      </Modal>

      {/* Share Modal */}
      <Modal show={showShareModal} onHide={() => setShowShareModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Share Your Meal Plan</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Share Link</Form.Label>
            <div className="d-flex">
              <Form.Control
                type="text"
                value={shareLink}
                readOnly
              />
              <Button
                variant="primary"
                className="ms-2"
                onClick={() => {
                  navigator.clipboard.writeText(shareLink);
                  alert('Link copied to clipboard!');
                }}
              >
                Copy
              </Button>
            </div>
          </Form.Group>
          <Alert variant="info">
            Share this link with friends or family to let them view your meal plan.
          </Alert>
        </Modal.Body>
      </Modal>

      {/* Weekly Progress Modal */}
      <Modal show={showProgressModal} onHide={() => setShowProgressModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Weekly Progress Report</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Card className="mb-4">
                <Card.Body>
                  <h5>Daily Calorie Intake</h5>
                  <div className="progress-chart">
                    {weeklyProgress.calories.map((calories, index) => (
                      <div key={index} className="progress-bar-container">
                        <div className="progress-label">Day {index + 1}</div>
                        <ProgressBar
                          now={(calories / preferences.calories) * 100}
                          label={`${calories} cal`}
                          variant={calories <= preferences.calories ? 'success' : 'warning'}
                        />
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6}>
              <Card>
                <Card.Body>
                  <h5>Macronutrient Distribution</h5>
                  <div className="macro-chart">
                    {['protein', 'carbs', 'fat'].map((macro) => (
                      <div key={macro} className="macro-item">
                        <div className="macro-label text-capitalize">{macro}</div>
                        <div className="macro-bars">
                          {weeklyProgress[macro].map((value, index) => (
                            <div
                              key={index}
                              className="macro-bar"
                              style={{
                                height: `${(value / Math.max(...weeklyProgress[macro])) * 100}%`,
                                backgroundColor: macro === 'protein' ? '#0d6efd' : macro === 'carbs' ? '#198754' : '#ffc107'
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          <Row className="mt-4">
            <Col>
              <Card>
                <Card.Body>
                  <h5>Plan Adherence</h5>
                  <ProgressBar
                    now={weeklyProgress.adherence}
                    label={`${weeklyProgress.adherence}%`}
                    variant={weeklyProgress.adherence >= 80 ? 'success' : weeklyProgress.adherence >= 60 ? 'warning' : 'danger'}
                  />
                  <p className="mt-2 text-muted">
                    This shows how well the generated meal plan matches your preferences.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default MealPlan; 