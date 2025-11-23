import React from "react";
import MotionCard from "../../ui/MotionCard";
import styled from "styled-components";
import { FaHome, FaHandsHelping, FaShieldAlt } from "react-icons/fa";

const MortgageProtectionCard = styled.section`
  background-color: var(
    --color-brand-200
  ); /* Light background similar to your current design */
  padding: 60px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2rem;
  border-radius: 0.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const CardContainer = styled.div`
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const CardHeader = styled.h2`
  color: var(--color-blue-700); /* Deep blue to match the color scheme */
  font-size: 2.25rem;
  margin-bottom: 20px;
  font-weight: bold;
`;

const CardSubText = styled.p`
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--color-grey-900); /* Softer text color */
  margin-bottom: 40px;
  max-width: 800px;
`;

const InfoContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  background-color: var(--color-brand-50); /* Near-white background */
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  box-shadow: var(--shadow-lg);

  @media (max-width: 768px) {
    padding: 15px;
  }
`;

const IconWrapper = styled.div`
  font-size: 4rem;
  color: #22c55e; /* Green color to match the accents in your design */
  margin-bottom: 0.75rem;
`;

const InfoTitle = styled.h3`
  font-size: 1.75rem;
  color: var(--color-brand-800); /* Dark blue for headings */
  margin-bottom: 10px;
`;

const InfoText = styled.p`
  font-size: 1.25rem;
  font-weight: 400;
  color: #475569; /* Softer grey-blue for the text */
`;

const MortgageProtectionSection = () => {
  return (
    <MotionCard>
      <MortgageProtectionCard>
        <CardContainer>
          <CardHeader>What is Mortgage Protection?</CardHeader>
          <CardSubText>
            Mortgage protection is a life insurance policy designed to pay off
            or cover your mortgage payments in case of death, disability, or
            serious illness. It ensures that your family can keep the home even
            when faced with financial uncertainty.
          </CardSubText>

          <InfoContainer>
            <InfoCard>
              <IconWrapper>
                <FaHome />
              </IconWrapper>
              <InfoTitle>Secure Your Home</InfoTitle>
              <InfoText>
                Protect your home by ensuring the mortgage is covered in case of
                an unexpected event.
              </InfoText>
            </InfoCard>

            <InfoCard>
              <IconWrapper>
                <FaHandsHelping />
              </IconWrapper>
              <InfoTitle>Support Your Loved Ones</InfoTitle>
              <InfoText>
                Mortgage protection provides peace of mind by ensuring your
                loved ones won't face eviction or foreclosure.
              </InfoText>
            </InfoCard>

            <InfoCard>
              <IconWrapper>
                <FaShieldAlt />
              </IconWrapper>
              <InfoTitle>Financial Stability</InfoTitle>
              <InfoText>
                This policy guarantees that your mortgage will be covered, so
                your family won't have to worry about repayments.
              </InfoText>
            </InfoCard>
          </InfoContainer>
        </CardContainer>
      </MortgageProtectionCard>
    </MotionCard>
  );
};

export default MortgageProtectionSection;
