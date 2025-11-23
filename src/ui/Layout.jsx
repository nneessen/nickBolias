import React from "react";
import styled from "styled-components";
import Header from "./Header";
import { Outlet, Link } from "react-router-dom"; // Import Outlet

const LayoutContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;

  @media (max-width: 768px) {
    padding: 0 15px;
  }

  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

const Footer = styled.footer`
  background-color: var(--color-grey-800);
  color: white;
  text-align: center;
  padding: 50px;
  margin-top: 20px;
`;

const FooterLink = styled(Link)`
  color: var(--color-brand-500);
  text-decoration: none;
  font-weight: bold;

  &:hover {
    color: var(--color-brand-700);
    text-decoration: underline;
  }
`;

const Layout = ({ landingPageRef }) => {
  return (
    <>
      <Header landingPageRef={landingPageRef} /> {/* Pass ref to Header */}
      <LayoutContainer>
        <Outlet />
      </LayoutContainer>
      <Footer>
        <p>&copy; 2025 Legacy Financial</p>
        <p>
          <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
          <FooterLink to="/terms-and-conditions">
            {" "}
            Terms & Conditions
          </FooterLink>
        </p>
      </Footer>{" "}
    </>
  );
};
export default Layout;
