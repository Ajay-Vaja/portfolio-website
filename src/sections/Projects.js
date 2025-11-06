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

const ProjectCard = styled(motion.div)`
  background: linear-gradient(135deg, #191919, #121212);
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 25px;
  box-shadow: 0 10px 25px rgba(0, 245, 160, 0.2);
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0,245,160,0.4);
  }
`;

const ProjectTitle = styled.h3`
  color: #00f5a0;
  margin-bottom: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const StatusBadge = styled.span`
  background: ${props => props.status === 'wip' ? 'rgba(255, 165, 0, 0.2)' : 'rgba(0, 245, 160, 0.2)'};
  color: ${props => props.status === 'wip' ? '#ffa500' : '#00f5a0'};
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.5px;
`;

const ProjectDesc = styled.p`
  color: #b2ffcc;
  line-height: 1.5;
  margin-bottom: 15px;
`;

const ProjectLink = styled.a`
  color: #1aff80;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const Projects = () => {
  const projects = [
    {
      title: "Smart Archiver",
      description: "Flutter app compressing less used photos to save device space.",
      link: "#",
      status: "wip" // Work in Progress
    },
    {
      title: "Resume Builder",
      description: "MERN stack app to create, customize, save, and download resumes in PDF format.",
      link: "https://github.com/Ajay-Vaja/Resume-Builder",
      status: "completed"
    },
    {
      title: "On-Demand Home Service Platform",
      description: "Full-stack web application for booking home services like plumbing, cleaning, and electrical work. Built with React frontend and Django backend.",
      link: "https://github.com/Ajay-Vaja/on-demand-home-services-",
      status: "completed"
    }
  ];

  return (
    <Section
      id="projects"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      variants={fadeInUp}
    >
      <Title>Projects</Title>
      {projects.map(({title, description, link, status}) => (
        <ProjectCard key={title} whileHover={{ scale: 1.03 }}>
          <ProjectTitle>
            {title}
            {status === "wip" && <StatusBadge status="wip">🚧 Work in Progress</StatusBadge>}
          </ProjectTitle>
          <ProjectDesc>{description}</ProjectDesc>
          {link !== "#" && (
            <ProjectLink href={link} target="_blank" rel="noopener noreferrer">
              View Project
            </ProjectLink>
          )}
        </ProjectCard>
      ))}
    </Section>
  );
}

export default Projects;
