import React, { useState} from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';

const Nav = styled.nav`
  position: fixed;
  width: 100%;
  top: 0;
  backdrop-filter: saturate(180%) blur(10px);
  background: rgba(22, 24, 41, 0.7);
  box-shadow: 0 4px 30px rgba(0,0,0,0.3);
  z-index: 999;
  padding: 15px 0;
`;

const NavList = styled.ul`
  display: flex;
  justify-content: center;
  gap: 35px;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  a {
    cursor: pointer;
    font-weight: 600;
    color: ${({active}) => (active ? '#00fff7' : '#cccccc')};
    position: relative;
    padding: 6px 0;
    font-size: 1.1rem;

    &::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 0;
      width: ${({active}) => (active ? '100%' : '0')};
      height: 2px;
      background: #00fff7;
      transition: width 0.3s ease;
    }

    &:hover {
      color: #00fff7;
    }

    &:hover::after {
      width: 100%;
    }
  }
`;

const Navbar = () => {
  const [active, setActive] = useState('about');

  const handleSetActive = (to) => setActive(to);

  return (
    <Nav>
      <NavList>
        {['about', 'skills', 'projects', 'education', 'certifications', 'contact'].map(
          section => (
            <NavItem key={section} active={active === section}>
              <Link
                to={section}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                onSetActive={handleSetActive}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </NavItem>
          )
        )}
      </NavList>
    </Nav>
  );
};

export default Navbar;
