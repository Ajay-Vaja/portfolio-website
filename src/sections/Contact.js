import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled(motion.section)`
  margin: 60px 0 100px 0;
  text-align: center;
`;

const Title = styled.h2`
  color: #00f5a0;
  font-size: 2.4rem;
  margin-bottom: 25px;
  letter-spacing: 1.1px;
`;

const ContactInfo = styled.p`
  font-size: 1.2rem;
  margin-bottom: 12px;
  color: #b2ffcc;
`;

const Link = styled.a`
  color: #1aff80;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
`;

const SocialButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: ${props => props.bgColor || 'linear-gradient(135deg, #0077b5, #005582)'};
  color: white;
  padding: 14px 28px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 5px 15px ${props => props.shadowColor || 'rgba(0, 119, 181, 0.3)'};
  min-width: 180px;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px ${props => props.shadowColor || 'rgba(0, 119, 181, 0.5)'};
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Contact = () => (
  <Section
    id="contact"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
    variants={fadeInUp}
  >
    <Title>Contact Me</Title>
    
    {/* Contact Info Text */}
    <ContactInfo>
      Email: <Link href="mailto:ajayvaja2127@gmail.com">ajayvaja2127@gmail.com</Link>
    </ContactInfo>
    <ContactInfo>
      Phone: <Link href="tel:+919316527858">+91 9316527858</Link>
    </ContactInfo>
    <ContactInfo>
      LinkedIn: <Link href="https://www.linkedin.com/in/vaja-ajay-" target="_blank" rel="noopener noreferrer">linkedin.com/in/vaja-ajay</Link>
    </ContactInfo>
    <ContactInfo>
      GitHub: <Link href="https://github.com/Ajay-Vaja" target="_blank" rel="noopener noreferrer">github.com/Ajay-Vaja</Link>
    </ContactInfo>

    {/* Social Buttons */}
    <ButtonContainer>
      <SocialButton 
        href="mailto:ajayvaja2127@gmail.com"
        bgColor="linear-gradient(135deg, #ea4335, #c5221f)"
        shadowColor="rgba(234, 67, 53, 0.4)"
      >
        📧 Email Me
      </SocialButton>

      <SocialButton 
        href="https://www.linkedin.com/in/vaja-ajay-" 
        target="_blank" 
        rel="noopener noreferrer"
        bgColor="linear-gradient(135deg, #0077b5, #005582)"
        shadowColor="rgba(0, 119, 181, 0.4)"
      >
        🔗 Connect on LinkedIn
      </SocialButton>

      <SocialButton 
        href="https://github.com/Ajay-Vaja" 
        target="_blank" 
        rel="noopener noreferrer"
        bgColor="linear-gradient(135deg, #333, #24292e)"
        shadowColor="rgba(51, 51, 51, 0.4)"
      >
        💻 View GitHub
      </SocialButton>
    </ButtonContainer>
  </Section>
);

export default Contact;
