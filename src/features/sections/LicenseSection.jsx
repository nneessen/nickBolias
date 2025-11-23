import Section from "../../ui/Section";
import MotionCard from "../../ui/MotionCard";
import LicensedStatesMap from "../aboutMe/LicensedStatesMap";

const LicenseSection = ({ licenseRef }) => {
  return (
    <div ref={licenseRef} id="licenses">
      <MotionCard>
        <Section height="200px" bgColor={`var(--color-brand-50)`}>
          <LicensedStatesMap />
        </Section>
      </MotionCard>
    </div>
  );
};

export default LicenseSection;
