import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  margin: 60px 0;
`;

const Title = styled.h2`
  color: #00f5a0;
  font-size: 2.4rem;
  margin-bottom: 25px;
  letter-spacing: 1.1px;
`;

const List = styled.ul`
  list-style-type: none;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  padding: 0;
`;

const ListItem = styled(motion.li)`
  background-color: #1c1c1c;
  padding: 12px 20px;
  border-radius: 30px;
  font-weight: 600;
  color: #00f5a0;
  cursor: default;
  user-select: none;
`;

const Skills = () => {
  const technicalSkills = ["Python", "JavaScript", "Django", "Express.js","Node.js", "MySQL", "MongoDB", "Git"];
  const softSkills = ["Problem-solving", "Adaptability", "Positive attitude"];

  return (
    <Section id="skills">
      <Title>Technical Skills</Title>
      <List>
        {technicalSkills.map(skill => 
          <ListItem 
            key={skill}
            whileHover={{ scale: 1.15, backgroundColor: "#00f5a0", color: "#121212" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {skill}
          </ListItem>
        )}
      </List>

      <Title style={{ marginTop: "40px" }}>Soft Skills</Title>
      <List>
        {softSkills.map(skill => 
          <ListItem 
            key={skill}
            whileHover={{ scale: 1.15, backgroundColor: "#00f5a0", color: "#121212" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {skill}
          </ListItem>
        )}
      </List>
    </Section>
  );
}

export default Skills;
