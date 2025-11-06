import React from 'react';
import styled from 'styled-components';

const Button = styled.a`
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #00f5a0;
  color: #121212;
  font-weight: 700;
  border-radius: 50px;
  padding: 12px 25px;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(0, 245, 160, 0.36);
  text-decoration: none;
  transition: background 0.3s ease;

  &:hover {
    background: #00d877;
  }

  z-index: 200;
`;

const ResumeButton = () => (
  <Button 
    href={`${process.env.PUBLIC_URL}/AjayVaja - Resume.pdf`}
    target="_blank" 
    rel="noopener noreferrer" 
    download="AjayVaja-Resume.pdf"
  >
    Download Resume
  </Button>
);

export default ResumeButton;
