import styled from "styled-components";
import React, { useRef } from "react";
import MortgageProtectionSection from "../features/sections/MortgageProtectionSection";
import PrimarySection from "../features/sections/PrimarySection.jsx";
import SectionTwo from "../features/sections/SectionTwo.jsx";
import SectionThree from "../features/sections/SectionThree.jsx";
import AboutMeSection from "../features/sections/AboutMeSection.jsx";
import LicenseSection from "../features/sections/LicenseSection.jsx";
import GetQuoteSection from "../features/sections/GetQuoteSection.jsx";
import LifeInsuranceSection from "../features/sections/LifeInsuranceSection.jsx";
import VideosSection from "../features/sections/VideosSection.jsx";
import TestimonialSection from "../features/sections/TestimonialSection.jsx";
import StatementSection from "../features/sections/StatementSection.jsx";

const HEADER_HEIGHT = 200;

const LandingPage = React.forwardRef((props, ref) => {
  const homeRef = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const licenseRef = useRef(null);
  const quoteRef = useRef(null);

  const scrollToSection = (sectionRef) => {
    if (sectionRef.current) {
      const topPosition = sectionRef.current.offsetTop - HEADER_HEIGHT;
      window.scrollTo({ top: topPosition, behavior: "smooth" });
    }
  };

  React.useImperativeHandle(ref, () => ({
    scrollToHome: () => scrollToSection(homeRef),
    scrollToHero: () => scrollToSection(heroRef),
    scrollToAbout: () => scrollToSection(aboutRef),
    scrollToLicenses: () => scrollToSection(licenseRef),
    scrollToQuote: () => scrollToSection(quoteRef),
  }));

  const handleScrollToQuote = () => {
    scrollToSection(quoteRef);
  };

  return (
    <>
      <PrimarySection
        homeRef={homeRef}
        handleScrollToQuote={handleScrollToQuote}
      />
      <SectionTwo heroRef={heroRef} handleScrollToQuote={handleScrollToQuote} />
      <MortgageProtectionSection />
      <SectionThree handleScrollToQuote={handleScrollToQuote} />
      <LifeInsuranceSection />
      <StatementSection />
      <TestimonialSection />
      <AboutMeSection aboutRef={aboutRef} />

      <VideosSection />
      <LicenseSection licenseRef={licenseRef} />
      <GetQuoteSection quoteRef={quoteRef} />
    </>
  );
});

LandingPage.displayName = "LandingPage";

export default LandingPage;
