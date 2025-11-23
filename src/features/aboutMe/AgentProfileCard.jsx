import React from "react";
import styled from "styled-components";
import headshot from "../../assets/images/headshot.jpg";
import { AgentProfile } from "../../constants/agentProfile";

const AgentProfileSection = styled.section`
  display: flex;
  justify-content: center;
  aligpngn-items: center;
  padding: 60px 20px;
  background-color: var(--color-blue-100);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const ProfileImage = styled.img`
  width: 300px;
  height: 300px;
  border-radius: 50%; /* Circular shape */
  object-fit: cover;
  margin-right: 40px;

  @media (max-width: 768px) {
    margin-right: 0;
    margin-bottom: 20px;
  }
`;

const ProfileTextContainer = styled.div`
  max-width: 600px; /* Limit the width of the text */
`;

const ProfileName = styled.h2`
  margin: 0 0 15px;
  color: var(--color-brand-900);
  font-size: 2rem;
  font-weight: 700;
`;

const ProfileBio = styled.p`
  font-size: 1.25rem;
  line-height: 1.6;
  color: var(--color-brand-700);
`;

const AgentProfileCard = React.forwardRef((props, ref) => {
  return (
    <AgentProfileSection>
      <ProfileImage
        src={headshot}
        alt={`${AgentProfile.firstName}'s headshot`}
      />
      <ProfileTextContainer>
        <ProfileName>
          {AgentProfile.firstName + " " + AgentProfile.lastName}
        </ProfileName>
        <ProfileBio>{AgentProfile.bio}</ProfileBio>
        {/* <Button variation="primary">Get a Quote</Button> */}
      </ProfileTextContainer>
    </AgentProfileSection>
  );
});

export default AgentProfileCard;
