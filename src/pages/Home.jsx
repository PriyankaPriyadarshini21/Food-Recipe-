import React from 'react';
import HeroSection from '../components/HeroSection';
import ActionButtons from '../components/ActionButtons';
import RecipeFilterPage from '../components/RecipeFilterPage';
import Footer from '../components/Footer';
import recipeData from '../data/recipes.json';
import { Container, Row, Col } from 'react-bootstrap';

const Home = () => {
  return (
    <>
      <HeroSection/>
      <ActionButtons/>
      <RecipeFilterPage/>
      <Footer/>
    </>
  );
};

export default Home;
