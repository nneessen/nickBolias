import React from "react";
import styled from "styled-components";

const CardContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: var(--color-brand-50);
  border-radius: var(--border-radius-md);
  padding: 20px; /* Increased padding for overall spacing */
  text-align: left;
  box-shadow: var(--shadow-md);

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const IconWrapper = styled.div`
  font-size: 2rem;
  padding: 1.5rem; /* Adjusted padding to match new layout */
  color: var(--color-green-700);

  @media (max-width: 768px) {
    margin-right: 0;
    margin-bottom: 10px;
  }
`;

const TextWrapper = styled.div`
  padding: 0 10px; /* Added padding to provide space around the text */

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 5px;
    color: var(--color-grey-800);
  }

  p {
    font-size: 1.25rem;
    font-weight: 400;
    color: var(--color-grey-600);
    margin-top: 5px; /* Slight margin to separate from the title */
  }
`;

const InfoCard = ({ icon, title, description }) => {
  return (
    <CardContainer>
      <IconWrapper>{icon}</IconWrapper>
      <TextWrapper>
        <h3>{title}</h3>
        <p>{description}</p>
      </TextWrapper>
    </CardContainer>
  );
};

export default InfoCard;
