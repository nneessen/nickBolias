import Section from "../../ui/Section";
import MotionCard from "../../ui/MotionCard";
import AgentProfileCard from "../aboutMe/AgentProfileCard";
import { AgentProfile } from "../../constants/agentProfile";

const AboutMeSection = ({ aboutRef }) => {
  return (
    <div ref={aboutRef} id="about">
      <MotionCard>
        <Section height="400px" bgColor={`var(--color-grey-50)`}>
          <AgentProfileCard
            name={`${AgentProfile.firstName} ${AgentProfile.lastName}`}
            bio={`${AgentProfile.firstName} is passionate about providing tailored life insurance solutions to protect families and their homes. With extensive expertise, ${AgentProfile.firstName} is dedicated to helping clients navigate their insurance needs with ease and confidence.`}
          />
        </Section>
      </MotionCard>
    </div>
  );
};

export default AboutMeSection;
