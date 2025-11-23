import styled from "styled-components";
import InfoCard from "../../ui/InfoCard";
import Section from "../../ui/Section";
import Button from "../../ui/Button";
import MotionCard from "../../ui/MotionCard";
import { FaTag, FaShieldAlt, FaCheck } from "react-icons/fa";

const Heading = styled.h1`
  font-size: 6rem;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 3.5rem;
  }

  @media (max-width: 480px) {
    font-size: 3rem;
  }
`;

const SectionContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const TextContainer = styled.div`
  text-align: center;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const InfoCardContainer = styled.div`
  display: grid;
  grid-template-rows: auto auto auto;
  gap: 20px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const StyledInfoCard = styled(InfoCard)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px;
  gap: 10px; /* Reduce gap between icon and heading */

  .icon {
    margin-bottom: 10px;
  }

  h3 {
    margin: 5px 0; /* Reduce space above and below the heading */
  }

  p {
    margin: 0;
    font-size: 1rem; /* Adjust font size for better fit */
  }
`;

const SectionTwo = ({ handleScrollToQuote, heroRef }) => {
  return (
    <div ref={heroRef} id="hero">
      <MotionCard>
        <Section height="400px" bgColor="transparent">
          <SectionContent>
            <TextContainer>
              <Heading>
                Protecting your{" "}
                <span style={{ color: "var(--color-green-700)" }}>
                  home and family
                </span>
              </Heading>
              <p>
                I help families navigate their life insurance options to find
                the best coverage for their needs, ensuring peace of mind and
                financial security.
              </p>
              <Button variation="primary" onClick={handleScrollToQuote}>
                Get Started
              </Button>
            </TextContainer>

            <InfoCardContainer>
              <StyledInfoCard
                icon={<FaTag />}
                title="Personalized Options"
                description="I work with over 30 A to A+ rated companies to find coverage that fits your budget."
              />
              <StyledInfoCard
                icon={<FaShieldAlt />}
                title="Trusted Expertise"
                description="With years of experience, I guide you through the process to make informed decisions."
              />
              <StyledInfoCard
                icon={<FaCheck />}
                title="Zero Pressure"
                description="There’s no obligation. I’m here to help you when you're ready."
              />
            </InfoCardContainer>
          </SectionContent>
        </Section>
      </MotionCard>
    </div>
  );
};

export default SectionTwo;
