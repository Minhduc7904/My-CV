import React from 'react';
import './App.css';
import styled from 'styled-components';
import CVContainer from './components/CVContainer';
import Header from './components/Header';
import Section from './components/Section';
import Profile from './components/Profile';
import CompactItem from './components/CompactItem';
import ExperienceItem from './components/ExperienceItem';
import { Skills, AwardsAndLanguages } from './components/Qualifications';
// Import CV data from separate file
import cvData from './data/cvData';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  min-height: 100vh;
  padding: 20px;
  background-color: #f5f5f5;

  @media print {
    display: block;
    min-height: unset;
    padding: 0;
    background: white;
  }
`;

const PrintButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 10px 16px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: var(--sans);
  font-size: 15px;
  font-weight: 600;

  &:hover {
    background-color: #45a049;
  }

  &:focus-visible {
    outline: 3px solid var(--ink);
    outline-offset: 2px;
  }

  @media print {
    display: none;
  }
`;

function App() {
  const { personalInfo, profile, experience, projects, education, details } = cvData;

  return (
    <AppContainer>
      <PrintButton onClick={() => window.print()}>Print CV</PrintButton>

      <CVContainer>
        <Header {...personalInfo} />
        <Profile {...profile} />

        <Section title="Skills">
          <Skills skills={details.skills} />
        </Section>

        <Section title="Work Experience & Training">
          {experience.map((item) => (
            <CompactItem key={item.title} {...item} />
          ))}
        </Section>

        <Section title="Projects">
          <ExperienceItem {...projects.medcare} />
          <ExperienceItem {...projects.examind} />
          <CompactItem {...projects.beeedu} />
        </Section>

        <Section title="Education & Awards">
          <CompactItem {...education} />
          <AwardsAndLanguages awards={details.awards} languages={details.languages} />
        </Section>
      </CVContainer>
    </AppContainer>
  );
}

export default App;
