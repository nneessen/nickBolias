import React from "react";
import styled from "styled-components";
import Button from "../../ui/Button";

const Container = styled.div`
  text-align: center;
  padding: 2rem;
  background-color: var(--color-grey-50);
  border-radius: var(--border-radius-lg);
  margin-top: 1rem;
`;

const Heading = styled.h3`
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
`;

const Text = styled.p`
  margin-bottom: 1rem;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const ContactSection = styled.div`
  margin: 1.5rem 0;
  padding: 1rem;
  background-color: var(--color-green-100);
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-md);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const ContactInfo = styled.p`
  margin: 0.5rem 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-grey-800);
`;

const LinkButton = styled.a`
  display: grid;
  padding: 0.8rem 1.5rem;
  color: white;
  background-color: var(--color-blue-700);
  border-radius: var(--border-radius-sm);
  text-decoration: none;
  margin-top: 1rem;
  &:hover {
    background-color: var(--color-blue-800);
  }
`;

const ScrollToTopButton = styled(Button)`
  margin-top: 1rem;
  padding: 1rem;
  cursor: pointer;
`;

const StepSeven = ({ agentProfile }) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container>
      <Heading>Thank You for Submitting Your Request!</Heading>
      <Text>
        <strong>{agentProfile.firstName}</strong> will be your advisor and is
        available to assist you with any questions you might have. Please save
        this contact information and feel free to reach out directly.
      </Text>

      {/* Contact Information Section */}
      <ContactSection>
        <Heading as="h4" style={{ fontSize: "1.5rem" }}>
          Contact Information
        </Heading>
        <ContactInfo>
          <strong>Name:</strong> {agentProfile.firstName}{" "}
          {agentProfile.lastName}
        </ContactInfo>
        <ContactInfo>
          <strong>Phone:</strong> {agentProfile.phoneNumber}
        </ContactInfo>
        <ContactInfo>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${agentProfile.emailAddress}`}>
            {agentProfile.emailAddress}
          </a>
        </ContactInfo>
        <ContactInfo>
          <strong>Agency:</strong> {agentProfile.agency}
        </ContactInfo>
        <ContactInfo>
          <strong>Licensed States:</strong>{" "}
          {agentProfile.statesLicensed.map((state) => state.state).join(", ")}
        </ContactInfo>
      </ContactSection>

      <Text>
        Book an appointment at a time that works best for you by clicking the
        button below.
      </Text>
      <LinkButton
        href={agentProfile.calendarLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        Schedule an Appointment
      </LinkButton>
      <ScrollToTopButton variation="secondary" onClick={handleScrollToTop}>
        Go to Top
      </ScrollToTopButton>
    </Container>
  );
};

export default StepSeven;
