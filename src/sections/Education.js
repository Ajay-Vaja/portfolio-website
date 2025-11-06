import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled(motion.section)`
  margin: 60px 0;
`;

const Title = styled.h2`
  color: #00f5a0;
  font-size: 2.4rem;
  margin-bottom: 25px;
  letter-spacing: 1.1px;
`;

const EduCard = styled.div`
  background-color: #1c1c1c;
  padding: 15px 20px;
  border-radius: 15px;
  margin-bottom: 20px;
  box-shadow: 0 8px 30px rgba(0, 255, 160, 0.15);
`;

const Degree = styled.h3`
  margin: 0 0 6px 0;
  color: #00f5a0;
`;

const Institute = styled.p`
  margin: 0 0 4px 0;
  font-weight: 600;
  color: #b2ffcc;
`;

const Details = styled.p`
  margin: 0;
  color: #a2d9b6;
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Education = () => (
  <Section
    id="education"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
    variants={fadeInUp}
  >
    <Title>Education</Title>
    <EduCard>
      <Degree>Master of Computer Applications (MCA)</Degree>
      <Institute>GLS University, Ahmedabad</Institute>
      <Details>CGPA: 8.34</Details>
    </EduCard>
    <EduCard>
      <Degree>Bachelor of Computer Applications (BCA)</Degree>
      <Institute>Bhakta Kavi Narsinh Mehta University</Institute>
      <Details>CGPA: 8.72</Details>
    </EduCard>
  </Section>
);

export default Education;
