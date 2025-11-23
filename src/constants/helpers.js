export const scrollToSection = (id) => {
  const section = document.getElementById(id);

  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
    // Optionally update the URL hash without causing a page jump
    window.history.pushState(null, null, `#${id}`);
  } else {
    console.error(`Section with id ${id} not found`);
  }
};
