import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import ResumeButton from "./components/ResumeButton";

const Container = ({ children }) => (
  <main style={{
    maxWidth: 900,
    margin: 'auto',
    padding: '20px 15px 50px',
    paddingTop: 0,
  }}>
    {children}
  </main>
);

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Container>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </Container>
      <ResumeButton />
    </>
  );
}

export default App;
