import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled(motion.section)`
  margin: 60px 0 80px 0;
`;

const Title = styled.h2`
  color: #00f5a0;
  font-size: 2.4rem;
  margin-bottom: 25px;
  letter-spacing: 1.1px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 30px;
  padding: 16px 0;
`;

const Card = styled.div`
  background: #181f25;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.10);
  padding: 14px;
  text-align: center;
`;

const CertLink = styled.a`
  text-decoration: none;
`;

const CertImage = styled.img`
  width: 100%;
  max-width: 210px;
  height: 140px;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  margin-bottom: 12px;
  transition: transform 0.2s;
  border: 1.5px solid #00f5a0;
  &:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 24px rgba(0,245,160,0.10);
  }
`;

const CertName = styled.div`
  font-weight: 600;
  color: #a2d9b6;
  font-size: 1.05rem;
  margin-top: 3px;
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

// You need both: preview image and PDF path
const certs = [
  {
    name: "Technology Job Simulation - Deloitte",
    img: "/certificates/Deloitte_Certificate_page-0001.jpg",    // Preview image
    pdf: "/certificates/Deloitte_Certificate.pdf"     // Full PDF
  },
  {
    name: "AI Foundations Associate - Oracle",
    img: "/certificates/Oracle Certificate_page-0001.jpg",    // Preview image
    pdf: "/certificates/Oracle Certificate.pdf"     // Full PDF
  },
  {
    name: "Full Stack Certificate - Simpli Learn",
    img: "/certificates/Full - Stack Certificate_page-0001.jpg",
    pdf: "/certificates/Full - Stack Certificate.pdf"
  },
  {
    name: "MERN Stack Certificate - Simpli Learn",
    img: "/certificates/MERN Stack - Certificate_page-0001.jpg",
    pdf: "/certificates/MERN Stack - Certificate.pdf"
  },
  {
    name: "Django Certificate",
    img: "/certificates/Django - Certificate_page-0001.jpg",
    pdf: "/certificates/Django - Certificate.pdf"
  }
];

const Certifications = () => (
  <Section
    id="certifications"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
    variants={fadeInUp}
  >
    <Title>Certifications</Title>
    <Grid>
      {certs.map(cert => (
        <Card key={cert.name}>
          <CertLink href={cert.pdf} target="_blank" rel="noopener noreferrer">
            <CertImage src={cert.img} alt={cert.name} />
          </CertLink>
          <CertName>{cert.name}</CertName>
        </Card>
      ))}
    </Grid>
  </Section>
);

export default Certifications;
