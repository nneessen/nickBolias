import React from "react";
import { AgentProfile } from "../constants/agentProfile";
import styled from "styled-components";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 30px;
  background-color: #f9fafb;
  position: sticky;
  top: 0;
  z-index: 100;

  @media (max-width: 768px) {
    padding: 10px 15px; /* Reduce padding on smaller screens */
  }
`;

const LogoImage = styled.img`
  height: 125px;
  width: auto;

  @media (max-width: 768px) {
    height: 80px; /* Reduce logo size on smaller screens */
  }

  @media (max-width: 480px) {
    height: 60px; /* Further reduce on very small screens */
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 6rem;

  @media (max-width: 768px) {
    gap: 2rem; /* Reduce gap between nav items on smaller screens */
  }

  @media (max-width: 480px) {
    display: none; /* Hide the navigation links on very small screens */
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  color: #374151;
  font-size: 1.5rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    color: #3b82f6;
  }

  @media (max-width: 768px) {
    font-size: 1.2rem; /* Reduce font size on smaller screens */
  }
`;

const GETAQUOTE = styled.span`
  color: var(--color-green-700);
`;

// Mobile menu button (hamburger icon)
const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 2rem;
  color: #374151;
  cursor: pointer;

  @media (max-width: 480px) {
    display: block; /* Show only on small screens */
  }
`;

// Dropdown menu for mobile
const MobileMenu = styled.div`
  display: none;
  position: absolute;
  top: 70px; /* Adjust based on header height */
  right: 15px;
  background-color: #f9fafb;
  box-shadow: var(--shadow-md);
  border-radius: 0.5rem;
  flex-direction: column;
  padding: 1rem;

  @media (max-width: 480px) {
    display: flex;
  }

  ${NavLink} {
    margin: 5px 0; /* Space each item vertically */
  }
`;

const Header = ({ landingPageRef }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const agencyName = AgentProfile.agency;

  const handleMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <HeaderContainer>
      <Nav>
        <NavLink onClick={() => landingPageRef.current.scrollToHome()}>
          Home
        </NavLink>
        <NavLink onClick={() => landingPageRef.current.scrollToAbout()}>
          About Me
        </NavLink>
        <NavLink onClick={() => landingPageRef.current.scrollToLicenses()}>
          Credentials
        </NavLink>
        <NavLink onClick={() => landingPageRef.current.scrollToQuote()}>
          <GETAQUOTE>Get a Quote</GETAQUOTE>
        </NavLink>
      </Nav>

      {/* Mobile Menu Button */}
      <MobileMenuButton onClick={handleMenuToggle}>☰</MobileMenuButton>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <MobileMenu>
          <NavLink
            onClick={() => {
              handleMenuToggle();
              landingPageRef.current.scrollToHome();
            }}
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => {
              handleMenuToggle();
              landingPageRef.current.scrollToAbout();
            }}
          >
            About Me
          </NavLink>
          <NavLink
            onClick={() => {
              handleMenuToggle();
              landingPageRef.current.scrollToLicenses();
            }}
          >
            Credentials
          </NavLink>
          <NavLink
            onClick={() => {
              handleMenuToggle();
              landingPageRef.current.scrollToQuote();
            }}
          >
            <GETAQUOTE>Get a Quote</GETAQUOTE>
          </NavLink>
        </MobileMenu>
      )}
    </HeaderContainer>
  );
};

export default Header;
