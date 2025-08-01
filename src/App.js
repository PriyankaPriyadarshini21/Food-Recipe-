import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import Signup from './pages/Signup';
import Explore from './pages/Explore';
import Help from './pages/Help';
import RecipesAndMenus from './pages/RecipesAndMenus';
import ShareRecipe from './pages/ShareRecipe';
import MealPlan from './pages/MealPlan';
import GroceryList from './pages/GroceryList';
import CookingTips from './pages/CookingTips';

const App = () => {
  const isAuthenticated = () => {
    return localStorage.getItem('token') !== null;
  };

  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated()) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <main style={{ paddingTop: '70px' }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/help" element={<Help />} />

            {/* Protected Routes */}
            <Route path="/" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/explore" element={
              <ProtectedRoute>
                <Explore />
              </ProtectedRoute>
            } />
            <Route path="/recipes" element={
              <ProtectedRoute>
                <RecipesAndMenus />
              </ProtectedRoute>
            } />
            <Route path="/share" element={
              <ProtectedRoute>
                <ShareRecipe />
              </ProtectedRoute>
            } />
            <Route path="/meal-plan" element={
              <ProtectedRoute>
                <MealPlan />
              </ProtectedRoute>
            } />
            <Route path="/grocery" element={
              <ProtectedRoute>
                <GroceryList />
              </ProtectedRoute>
            } />
            <Route path="/tips" element={
              <ProtectedRoute>
                <CookingTips />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
