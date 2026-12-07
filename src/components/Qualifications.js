import React from 'react';
import styled from 'styled-components';

const SkillGrid = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 1px 14px;

  dt {
    font-weight: 700;
  }
`;

const Award = styled.div`
  color: ${({ $highlighted }) => ($highlighted ? '#c99700' : 'inherit')};
  font-weight: ${({ $highlighted }) => ($highlighted ? 700 : 400)};
`;

export const Skills = ({ skills }) => (
  <SkillGrid>
    {skills.map((category) => (
      <React.Fragment key={category.name}>
        <dt>{category.name}</dt>
        <dd>{category.skills.join(', ')}</dd>
      </React.Fragment>
    ))}
  </SkillGrid>
);

export const AwardsAndLanguages = ({ awards, languages }) => (
  <>
    {awards.map((award, index) => (
      <Award key={`${award.name}-${award.year}`} $highlighted={index === 0}>
        {award.name} ({award.year})
      </Award>
    ))}
    <div><strong>Languages:</strong> {languages}</div>
  </>
);
