import React from 'react';
import { Carousel } from 'react-bootstrap';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import './HeroSection.css';

const trendingItems = [
  {
    title: "Mike’s famous salad with cheese",
    author: "John Mike",
    image: "/assets/Rectangle 20.svg",
  },
  {
    title: "Spicy grilled chicken platter",
    author: "Chef Anna",
    image: "/assets/Rectangle 20.svg",
  },
  {
    title: "Vegetarian bowl special",
    author: "Foodie Joe",
    image: "/assets/Rectangle 20.svg",
  },
];

const CarouselSection = () => {
  return (
    <div className="trending-carousel-container">
      <Carousel
        fade
        indicators
        prevIcon={
          <span className="custom-arrow prev-arrow">
            <FiArrowLeft />
          </span>
        }
        nextIcon={
          <span className="custom-arrow next-arrow">
            <FiArrowRight />
          </span>
        }
      >
        {trendingItems.map((item, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100 trending-img"
              src={item.image}
              alt={`Slide ${index}`}
            />
            <div className="carousel-caption custom-caption text-start">
              <p className="trending-label">Trending now</p>
              <h3>{item.title}</h3>
              <p className="author">By {item.author}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default CarouselSection;
