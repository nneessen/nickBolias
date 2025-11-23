import React from "react";
import styled from "styled-components";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css"; // Import blur effect

const CardContainer = styled.div`
  display: flex;
  flex-direction: ${({ imageLeft }) => (imageLeft ? "row" : "row-reverse")};
  align-items: center;
  justify-content: space-between;
  background-color: ${({ bgColor }) =>
    `var(--color-${bgColor}-700)` || "var(--color-grey-100)"};
  border-radius: var(--border-radius-md);
  overflow: hidden;
  width: ${({ width }) => width || "100%"};
  height: ${({ height }) => height || "100vh"};
  box-shadow: var(--shadow-md);
  margin-top: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    padding: 1rem; /* Add padding for mobile */
  }
`;

const CardImageWrapper = styled.div`
  width: 50%;
  height: 100%;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
  }
`;

const CardContent = styled.div`
  padding: 20px;
  width: 50%;
  text-align: center;

  @media (max-width: 768px) {
    width: 100%; /* Full width on mobile */
    padding: 1rem; /* Adjust padding for better spacing */
    text-align: left; /* Align text to the left for readability */
  }

  h2 {
    font-size: 3.5rem;
    font-weight: 600;
    color: ${({ textColor }) => textColor || "var(--color-brand-500)"};

    @media (max-width: 768px) {
      font-size: 2rem; /* Adjust font size for smaller screens */
    }
  }

  p {
    font-size: 2rem;
    font-weight: 400;
    color: ${({ textColor }) => textColor || "var(--color-grey-500)"};
    margin: 10px 0;

    @media (max-width: 768px) {
      font-size: 1.5rem; /* Adjust font size for smaller screens */
    }
  }
`;

const Card = ({
  imageSrc,
  title,
  description,
  imageLeft = true,
  width,
  height,
  bgColor,
  textColor,
  children,
}) => {
  return (
    <CardContainer
      imageLeft={imageLeft}
      width={width}
      height={height}
      bgColor={bgColor}
    >
      <CardImageWrapper>
        <LazyLoadImage
          alt={title}
          src={imageSrc} // Use the passed image source
          effect="blur" // Add blur effect during load
          width="100%"
          height="100%"
          style={{ objectFit: "cover" }} // Ensures the image covers the entire container
        />
      </CardImageWrapper>
      <CardContent textColor={textColor}>
        <h2>{title}</h2>
        <p>{description}</p>
        {children} {/* Render children here */}
      </CardContent>
    </CardContainer>
  );
};

export default Card;
