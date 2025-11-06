import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const HeroContainer = styled(motion.section)`
  height: 90vh;
  max-width: 900px;
  margin: 30px auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  padding: 0 20px;
  background-color: #1e1e1e;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    gap: 30px;
  }
`;

const TextContent = styled.div`
  max-width: 480px;
  text-align: left;

  @media (max-width: 768px) {
    max-width: 90%;
    text-align: center;
  }
`;

const Name = styled.h1`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 3.5rem;
  font-weight: 900;
  color: #80c0ff;
  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Tagline = styled.p`
  font-size: 1.4rem;
  line-height: 1.5;
  color: #c0c8dd;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const ProfileImage = styled.img`
  width: 240px;
  height: 240px;
  border-radius: 50%;
  border: 4px solid #80c0ff;
  object-fit: cover;
  object-position: top;  // Ensures top is visible
  box-shadow: 0 8px 20px rgba(128, 192, 255, 0.7);

  @media (max-width: 768px) {
    width: 180px;
    height: 180px;
  }
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => (
  <HeroContainer
    initial="hidden"
    animate="visible"
    variants={fadeInUp}
    transition={{ duration: 1 }}
  >
    <TextContent>
      <Name>Ajay Vaja</Name>
      <Tagline>
        Backend | Python Developer | QA Enthusiast <br />
        Skilled in Django, Express, Node.js, MySQL, MongoDB <br />
        Delivering reliable backend solutions <br />
  a     nd embracing software quality.
      </Tagline>

    </TextContent>
    <ProfileImage src="/profile.jpg" alt="Ajay Vaja Profile" />
  </HeroContainer>
);

export default Hero;
