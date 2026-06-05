import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import GithubStats from "./components/GithubStats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import portfolioData from "./data/portfolioData";

function App() {
  const {
    navLinks,
    hero,
    about,
    skills,
    projects,

    education,
    github,
    contact,
    footer,
    socials,
  } = portfolioData;

  return (
    <div className="app">
      <Navbar links={navLinks} />
      <Hero hero={hero} socials={socials} />
      <main>
        <About about={about} />
        <Skills skills={skills} />
        <Projects projects={projects} />
    
        <Education education={education} />
        <GithubStats github={github} />
        <Contact contact={contact} />
      </main>
      <Footer footer={footer} />
    </div>
  );
}

export default App;
