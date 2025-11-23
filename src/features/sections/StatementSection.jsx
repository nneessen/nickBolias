import React from "react";
import styled from "styled-components";
import lovedOnes from "../../assets/images/lovedOnes.svg";
import cardImage4 from "../../assets/images/cardImage4.jpg";
import MotionCard from "../../ui/MotionCard";

// Container for background and overlay text
const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative; /* Enables layering */
  width: 100%;
  height: 60vh;
  background-image: url(${cardImage4});
  background-size: cover;
  background-position: center;
  overflow: hidden;
  margin-top: 1rem;
  border-radius: 8px;
`;

// Overlay text image (lovedOnes SVG)
const OverlayImage = styled.img`
  position: absolute;
  width: 100%; /* Increase width for larger size */
  max-width: 800px; /* Adjust max width for desired size */
  height: auto;
  z-index: 1;
  filter: brightness(0) invert(1);
`;
const StatementSection = () => {
  return (
    <ImageContainer>
      <MotionCard>
        <OverlayImage src={lovedOnes} alt="Protect Your Loved Ones" />
      </MotionCard>
    </ImageContainer>
  );
};

export default StatementSection;
