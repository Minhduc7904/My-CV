import React from 'react';
import styled from 'styled-components';

const ItemContainer = styled.article`
  margin-bottom: 8px;
  break-inside: avoid;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
`;

const Title = styled.h3`
  font-family: var(--serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--ink);
`;

const Tagline = styled.span`
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 400;
  margin-left: 10px;
`;

const Period = styled.div`
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
`;

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 12.5px;
`;

const Position = styled.div`
  font-weight: 600;
`;

const Links = styled.div`
  display: flex;
  gap: 12px;

  a {
    color: var(--link);
    text-underline-offset: 2px;
  }
`;

const ProblemSolution = styled.dl`
  display: grid;
  grid-template-columns: 62px 1fr;
  gap: 2px 8px;
  margin: 4px 0 3px;
  padding: 5px 10px;
  background: var(--tint);
  border-left: 3px solid var(--accent);

  dt {
    font-weight: 700;
  }
`;

const BulletList = styled.ul`
  padding-left: 16px;
`;

const ExperienceItem = ({
  name,
  tagline,
  position,
  period,
  links = [],
  problem,
  solution,
  highlights = []
}) => (
  <ItemContainer>
    <TitleRow>
      <Title>
        {name}
        <Tagline>{tagline}</Tagline>
      </Title>
      <Period>{period}</Period>
    </TitleRow>
    <MetaRow>
      <Position>{position}</Position>
      <Links>
        {links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ))}
      </Links>
    </MetaRow>
    <ProblemSolution>
      <dt>Problem</dt>
      <dd>{problem}</dd>
      <dt>Solution</dt>
      <dd>{solution}</dd>
    </ProblemSolution>
    <BulletList>
      {highlights.map((item) => (
        <li key={item.label}>
          <strong>{item.label}:</strong> {item.text}
        </li>
      ))}
    </BulletList>
  </ItemContainer>
);

export default ExperienceItem;
