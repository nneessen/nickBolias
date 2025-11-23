import React from "react";
import MotionCard from "../../ui/MotionCard";
import styled from "styled-components";
import { FaUserShield, FaPiggyBank, FaHeartbeat } from "react-icons/fa";

const LifeInsuranceCard = styled.section`
  background-color: var(--color-green-100); /* Light background */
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
  color: var(--color-blue-700); /* Deep blue color */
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
  color: #2563eb; /* Blue color for life insurance theme */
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

const LifeInsuranceSection = () => {
  return (
    <MotionCard>
      <LifeInsuranceCard>
        <CardContainer>
          <CardHeader>Why Choose Life Insurance?</CardHeader>
          <CardSubText>
            Life insurance is a financial tool that provides protection and
            peace of mind for your loved ones. It helps cover expenses, ensures
            a stable future, and relieves the financial burden during
            challenging times.
          </CardSubText>

          <InfoContainer>
            <InfoCard>
              <IconWrapper>
                <FaUserShield />
              </IconWrapper>
              <InfoTitle>Protect Your Family</InfoTitle>
              <InfoText>
                Life insurance provides a safety net, ensuring your family has
                the financial support needed in the event of your absence.
              </InfoText>
            </InfoCard>

            <InfoCard>
              <IconWrapper>
                <FaPiggyBank />
              </IconWrapper>
              <InfoTitle>Build Financial Security</InfoTitle>
              <InfoText>
                Some life insurance policies accumulate cash value over time,
                helping you grow a financial cushion for the future.
              </InfoText>
            </InfoCard>

            <InfoCard>
              <IconWrapper>
                <FaHeartbeat />
              </IconWrapper>
              <InfoTitle>Plan for Uncertainties</InfoTitle>
              <InfoText>
                Prepare for life’s unexpected challenges by ensuring that key
                expenses are covered, reducing financial stress for loved ones.
              </InfoText>
            </InfoCard>
          </InfoContainer>
        </CardContainer>
      </LifeInsuranceCard>
    </MotionCard>
  );
};

export default LifeInsuranceSection;
