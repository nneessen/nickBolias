import React from "react";
import styled from "styled-components";
import { AgentProfile } from "../../constants/agentProfile";

const TermsWrapper = styled.div`
  padding: 40px 20px;
  max-width: 900px;
  margin: 2rem auto;
  background-color: var(--color-brand-50);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: var(--color-brand-800);
  text-align: center;
  margin-bottom: 30px;
`;

const LastUpdated = styled.p`
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: center;
  margin-bottom: 30px;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  color: var(--color-brand-700);
  margin-top: 20px;
  margin-bottom: 10px;
`;

const Paragraph = styled.p`
  font-size: 1.6rem;
  color: var(--color-grey-700);
  line-height: 1.8;
  margin-bottom: 20px;
`;

const List = styled.ul`
  font-size: 1.6rem;
  color: var(--color-grey-700);
  line-height: 1.8;
  padding-left: 20px;
  list-style: disc;
  margin-bottom: 20px;
`;

const ListItem = styled.li`
  margin-bottom: 10px;
`;

const ContactInfo = styled.p`
  font-size: 1.6rem;
  color: var(--color-grey-800);
  font-weight: 600;
  margin-top: 20px;
`;

const TermsAndConditions = () => {
  return (
    <TermsWrapper>
      <Title>Terms and Conditions</Title>
      <LastUpdated>Last Updated: September 2024</LastUpdated>

      <SectionTitle>1. Acceptance of Terms</SectionTitle>
      <Paragraph>
        By accessing or using our services, you agree to be bound by these Terms
        and Conditions. If you do not agree, you may not use our services.
      </Paragraph>

      <SectionTitle>2. Use of Services</SectionTitle>
      <Paragraph>
        You agree to use our services only for lawful purposes and in accordance
        with these Terms.
      </Paragraph>
      <List>
        <ListItem>
          You will not use our services to engage in any unlawful or fraudulent
          activity.
        </ListItem>
        <ListItem>
          You will not attempt to gain unauthorized access to our systems or
          data.
        </ListItem>
        <ListItem>
          You will not interfere with or disrupt the functionality of our
          website or services.
        </ListItem>
      </List>

      <SectionTitle>3. Intellectual Property</SectionTitle>
      <Paragraph>
        All content, trademarks, and other intellectual property on our website
        are owned by us or our licensors and are protected by applicable laws.
        You may not use, copy, or distribute any of this content without our
        express written consent.
      </Paragraph>

      <SectionTitle>4. Limitation of Liability</SectionTitle>
      <Paragraph>
        We are not liable for any direct, indirect, incidental, or consequential
        damages arising from your use of our services. Our total liability for
        any claim shall not exceed the amount paid by you for the service in
        question.
      </Paragraph>

      <SectionTitle>5. Termination</SectionTitle>
      <Paragraph>
        We reserve the right to terminate or suspend your access to our services
        without notice if we determine that you have violated these Terms or any
        applicable laws.
      </Paragraph>

      <SectionTitle>6. Governing Law</SectionTitle>
      <Paragraph>
        These Terms and Conditions are governed by the laws of the state where
        our company is headquartered, without regard to its conflict of law
        principles.
      </Paragraph>

      <SectionTitle>7. Changes to These Terms</SectionTitle>
      <Paragraph>
        We may update these Terms and Conditions from time to time. The updated
        Terms will be posted on our website with the updated "Last Updated"
        date.
      </Paragraph>

      <SectionTitle>8. Contact Us</SectionTitle>
      <Paragraph>
        If you have any questions or concerns about these Terms and Conditions,
        please contact us at:
      </Paragraph>
      <ContactInfo>{AgentProfile.emailAddress}</ContactInfo>
    </TermsWrapper>
  );
};

export default TermsAndConditions;
