import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const CardImage = ({ src, alt }) => {
  return (
    <LazyLoadImage
      alt={alt}
      effect="blur" // Adds blur effect during lazy loading
      src={src}
      width="100%"
      height="100%"
      style={{ objectFit: "cover" }}
    />
  );
};

export default CardImage;
