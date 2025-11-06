import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled(motion.section)`
  margin: 60px 0;
`;

const Title = styled.h1`
  color: #00f5a0;
  font-size: 2.8rem;
  margin-bottom: 15px;
  letter-spacing: 1.4px;
`;

const Paragraph = styled.p`
  font-size: 1.3rem;
  line-height: 1.7;
  max-width: 700px;
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const About = () => (
  <Section
    id="about"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
    variants={fadeInUp}
  >
    <Title>About Me</Title>
    <Paragraph>
      <p>
  I am Ajay Vaja, a Backend & Python Developer with a keen interest in QA.
  <ul>
    <li>Skilled in Django, Express, Node.js, MySQL, and MongoDB</li>
    <li>Focused on building reliable backend solutions</li>
    <li>Committed to embracing software quality and QA</li>
    <li>Enjoy technical problem-solving and continuous learning</li>
  </ul>
</p>

    </Paragraph>
  </Section>
);

export default About;
