import React from "react";
import MotionCard from "../../ui/MotionCard";
import styled from "styled-components";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from "react-icons/fa";
import { AgentProfile } from "../../constants/agentProfile";

// Carousel container with a set width and centered alignment
const CarouselContainer = styled.div`
  max-width: 1000px; /* Fixed max width for larger screens */
  width: 90%; /* Responsive width */
  margin: 0 auto;
  padding: 20px 0;
  position: relative;

  .slick-slide {
    display: flex !important; /* Ensures slides take full width */
    justify-content: center;
    opacity: 0.5;
    transition: opacity 0.5s ease; /* Smooth opacity transition */
  }

  .slick-active {
    opacity: 1; /* Full opacity for active slides */
  }

  .slick-list {
    overflow: hidden; /* Hide overflow to avoid content spillage */
  }

  .slick-track {
    display: flex;
    align-items: center;
  }
`;

// Testimonial card styling with controlled width to center the card
const TestimonialCard = styled.div`
  padding: 20px;
  border-radius: 12px;
  background-color: ${({ bgColor }) => bgColor || "#f1f5f9"};
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  width: 100%; /* Ensures card takes up container width */
  max-width: 600px; /* Constrains card width */
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #334155;

  &:hover {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const QuoteIcon = styled.div`
  font-size: 2rem;
  color: #1e40af;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const TestimonialText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  color: #475569;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Author = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  color: #1e3a8a;
  margin-top: 20px;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

// Custom arrow styling for responsive navigation
const ArrowButton = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2rem;
  color: #475569;
  cursor: pointer;
  z-index: 2;

  ${({ left }) => (left ? `left: -20px;` : `right: -20px;`)}

  &:hover {
    transform: translateY(-50%) scale(1.2);
    color: #1e40af;
  }

  &:active {
    transform: translateY(-50%) scale(0.9);
    color: #0f172a;
  }
`;

const settings = {
  infinite: true,
  slidesToShow: 1,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 4000,
  pauseOnHover: true,
  nextArrow: (
    <ArrowButton>
      <FaArrowRight />
    </ArrowButton>
  ),
  prevArrow: (
    <ArrowButton left>
      <FaArrowLeft />
    </ArrowButton>
  ),
};

const testimonials = [
  {
    text: "This service has completely transformed my life. I couldn't be happier with the outcome!",
    author: "Jennifer Atkisson",
    bgColor: "var(--color-brand-200)",
  },
  {
    text: `Highly recommended! ${AgentProfile.firstName} was incredibly professional and helpful every step of the way.`,
    author: "John Swoone",
    bgColor: "var(--color-yellow-100)",
  },
  {
    text: "Fantastic experience! The quality of service exceeded my expectations.",
    author: "Alex Thompson",
    bgColor: "var(--color-indigo-100)",
  },
  {
    text: "I have never felt so confident in a decision. Thank you for your amazing support!",
    author: "Martha Hodges",
    bgColor: "var(--color-green-100)",
  },
];

const TestimonialsSection = () => {
  return (
    <MotionCard>
      <CarouselContainer>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} bgColor={testimonial.bgColor}>
              <QuoteIcon>
                <FaQuoteLeft />
              </QuoteIcon>
              <TestimonialText>{testimonial.text}</TestimonialText>
              <Author>- {testimonial.author}</Author>
            </TestimonialCard>
          ))}
        </Slider>
      </CarouselContainer>
    </MotionCard>
  );
};

export default TestimonialsSection;
