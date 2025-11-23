import React, { useState } from "react";
import styled from "styled-components";

const Burger = styled.div`
  display: none;
  cursor: pointer;
  font-size: 2rem;
  color: var(--color-grey-700);

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileNav = styled.div`
  display: ${({ open }) => (open ? "flex" : "none")};
  flex-direction: column;
  align-items: center;
  position: absolute;
  top: 60px; /* Adjust based on your header height */
  right: 0;
  background-color: var(--color-grey-50);
  width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  a {
    padding: 10px 20px;
    text-decoration: none;
    color: var(--color-grey-700);
    font-size: 1.2rem;
    width: 100%;
    text-align: center;

    &:hover {
      background-color: var(--color-brand-500);
      color: white;
    }
  }
`;

const BurgerMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Burger onClick={() => setOpen(!open)}>
        ☰ {/* This could be replaced with an actual burger icon */}
      </Burger>
      <MobileNav open={open}>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/contact">Contact</a>
      </MobileNav>
    </>
  );
};

export default BurgerMenu;
