/* eslint-disable no-unused-vars */
import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
  `,
  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;
  `,
};

const variations = {
  primary: css`
    box-shadow: var(--shadow-md);
    color: var(--color-brand-50);
    background-color: var(--color-blue-700);

    &:hover {
      background-color: var(--color-indigo-700);
      box-shadow: var(--shadow-lg);
    }
  `,
  secondary: css`
    color: var(--color-indigo-700);
    background: var(--color-grey-0);
    border: 1px solid var(--color-grey-200);

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
  danger: css`
    color: var(--color-red-100);
    background-color: var(--color-red-700);

    &:hover {
      background-color: var(--color-red-800);
    }
  `,
  green: css`
    color: var(--color-grey-50);
    background-color: var(--color-green-700);

    &:hover {
      background-color: var(--color-grey-50);
      color: var(--color-grey-700);
      font-weight: 600;
    }
  `,
};

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  margin: 0.5rem;
  box-shadow: var(--shadow-sm);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  ${(props) => sizes[props.size]}
  ${(props) => variations[props.variation]}

  &:hover {
    transform: scale(1.05); /* Slight scaling on hover */
  }

  &:active {
    transform: scale(0.95); /* Slight shrinking on click */
    box-shadow: var(--shadow-sm); /* Shadow reduces on click */
  }
`;

Button.defaultProps = {
  $variation: "primary",
  size: "medium",
};

export default Button;
