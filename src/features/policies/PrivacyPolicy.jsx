import React from "react";
import styled from "styled-components";
import { AgentProfile } from "../../constants/agentProfile";

const PrivacyWrapper = styled.div`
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

const PrivacyPolicy = () => {
  return (
    <PrivacyWrapper>
      <Title>Privacy Policy</Title>
      <LastUpdated>Last Updated: September 2024</LastUpdated>

      <SectionTitle>1. Information We Collect</SectionTitle>
      <Paragraph>We may collect the following types of information:</Paragraph>
      <List>
        <ListItem>
          <strong>Personal Information:</strong> Includes your name, address,
          email address, phone number, date of birth, and any other information
          you voluntarily provide to us.
        </ListItem>
        <ListItem>
          <strong>Financial Information:</strong> Includes bank account details,
          Social Security Number (SSN), and other sensitive information required
          for underwriting and processing insurance applications.
        </ListItem>
        <ListItem>
          <strong>Health Information:</strong> May include any health-related
          information you voluntarily provide as part of the insurance
          application process.
        </ListItem>
        <ListItem>
          <strong>Usage Data:</strong> Information automatically collected when
          you visit our website, such as IP address, browser type, and pages
          visited.
        </ListItem>
      </List>

      <SectionTitle>2. How We Use Your Information</SectionTitle>
      <Paragraph>
        We use the information we collect for the following purposes:
      </Paragraph>
      <List>
        <ListItem>
          To provide and manage insurance services, including quotes,
          applications, and claims processing.
        </ListItem>
        <ListItem>
          To communicate with you regarding your insurance policies and any
          related inquiries.
        </ListItem>
        <ListItem>
          To comply with legal obligations and regulatory requirements.
        </ListItem>
        <ListItem>
          To improve our website and services by analyzing usage trends.
        </ListItem>
      </List>

      <SectionTitle>3. Sharing Your Information</SectionTitle>
      <Paragraph>We may share your information with:</Paragraph>
      <List>
        <ListItem>
          <strong>Insurance Carriers:</strong> To facilitate the underwriting
          process and manage your insurance policies.
        </ListItem>
        <ListItem>
          <strong>Service Providers:</strong> Third-party companies that perform
          services on our behalf, such as payment processing, data analysis, and
          customer service.
        </ListItem>
        <ListItem>
          <strong>Legal Authorities:</strong> If required by law, to comply with
          a legal process, or to protect our rights and the rights of others.
        </ListItem>
      </List>

      <SectionTitle>4. Your Choices and Rights</SectionTitle>
      <Paragraph>You have the right to:</Paragraph>
      <List>
        <ListItem>
          <strong>Access and Update Your Information:</strong> You can request
          access to the personal information we hold about you and request
          corrections if it is inaccurate.
        </ListItem>
        <ListItem>
          <strong>Opt-Out:</strong> You can opt-out of receiving marketing
          communications from us by following the unsubscribe instructions in
          the communication or contacting us directly.
        </ListItem>
        <ListItem>
          <strong>Request Deletion:</strong> You can request the deletion of
          your personal information, subject to certain legal exceptions.
        </ListItem>
      </List>

      <SectionTitle>5. Security of Your Information</SectionTitle>
      <Paragraph>
        We implement appropriate technical and organizational measures to
        protect your personal information from unauthorized access, disclosure,
        alteration, or destruction. However, no data transmission over the
        internet or storage system can be guaranteed to be 100% secure.
      </Paragraph>

      <SectionTitle>6. Retention of Your Information</SectionTitle>
      <Paragraph>
        We retain your personal information for as long as necessary to fulfill
        the purposes outlined in this Privacy Policy, unless a longer retention
        period is required or permitted by law.
      </Paragraph>

      <SectionTitle>7. Changes to This Privacy Policy</SectionTitle>
      <Paragraph>
        We may update this Privacy Policy from time to time. When we do, we will
        post the updated policy on our website and update the "Last Updated"
        date at the top of this page.
      </Paragraph>

      <SectionTitle>8. Contact Us</SectionTitle>
      <Paragraph>
        If you have any questions or concerns about this Privacy Policy or our
        practices, please contact us at:
      </Paragraph>
      <ContactInfo>{AgentProfile.emailAddress}</ContactInfo>
    </PrivacyWrapper>
  );
};

export default PrivacyPolicy;
