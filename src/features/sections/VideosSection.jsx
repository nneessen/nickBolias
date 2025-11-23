import React from "react";
import MotionCard from "../../ui/MotionCard";
import styled from "styled-components";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const CarouselContainer = styled.div`
  max-width: 1000px; /* Fixed max width for larger screens */
  width: 100%; /* Full width within the container */
  margin: 0 auto;
  padding: 40px 50px; /* Increase padding on left and right to allow space for arrows */
  position: relative;

  .slick-slide {
    display: flex;
    justify-content: center;
    opacity: 0.5;
    transition: all 0.5s ease;
  }

  .slick-center {
    opacity: 1;
  }

  .slick-list {
    overflow: hidden;
  }
`;
const VideoCard = styled.div`
  width: 280px; /* Fixed width to prevent overflow */
  max-width: 100%;
  padding: 10px;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;

  iframe {
    width: 100%; /* Full width */
    height: 180px; /* Adjusted height */
    border-radius: 8px;
    border: none;
  }

  h3 {
    font-size: 1.25rem;
    color: #2563eb;
    margin-top: 15px;
    text-align: center;
  }
`;

const ArrowButton = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2rem;
  color: #475569;
  cursor: pointer;
  z-index: 2;
  transition:
    transform 0.2s ease,
    color 0.2s ease;

  ${({ left }) =>
    left
      ? `left: 10px;`
      : `right: 10px;`} /* Adjusted position to keep arrows within the container */

  &:hover {
    transform: translateY(-50%) scale(1.2);
    color: #1e40af;
  }

  &:active {
    transform: translateY(-50%) scale(0.9);
    color: #0f172a;
  }
`;
const VideosSection = () => {
  const settings = {
    infinite: true,
    centerMode: true,
    slidesToShow: 3,
    speed: 500,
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
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "20px",
        },
      },
    ],
  };

  return (
    <MotionCard>
      <CarouselContainer>
        <Slider {...settings}>
          <VideoCard>
            <iframe
              src="https://www.youtube.com/embed/mSUIK-M2WSk?si=df-_9DfP-Dn3xU6L"
              title="Mortgage Protection"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <h3>Mortgage Protection</h3>
          </VideoCard>

          <VideoCard>
            <iframe
              src="https://www.youtube.com/embed/xEumF_1FeNY?si=OaM9nW3md9-ycyWI"
              title="Term Life Insurance"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <h3>Term Life Insurance</h3>
          </VideoCard>

          <VideoCard>
            <iframe
              src="https://www.youtube.com/embed/jeXKNQ4DETQ?si=B_iNqlmQneYrlfMn"
              title="Life Insurance Explained"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <h3>Life Insurance Explained</h3>
          </VideoCard>

          <VideoCard>
            <iframe
              src="https://www.youtube.com/embed/RklbgezJUFk?si=1rOAa69S5LA5_95Y"
              title="Indexed Universal Life (IUL)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <h3>Indexed Universal Life (IUL)</h3>
          </VideoCard>
        </Slider>
      </CarouselContainer>
    </MotionCard>
  );
};

export default VideosSection;
