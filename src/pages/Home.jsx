import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import ProjectsPreview from "../components/sections/ProjectsPreview";
import Skills from "../components/sections/Skills";
import Faith from "../components/sections/Faith";
import Contact from "../components/sections/Contact";
import { useTitle } from "../hooks/useTitle";

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <About />
      <ProjectsPreview />
      <Skills />
      <Faith />
      <Contact />
    </>
  );
}
