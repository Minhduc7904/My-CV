import React from 'react';
import styled from 'styled-components';

// A two-line entry for everything that supports the featured projects:
// experience, smaller projects and education.
const ItemContainer = styled.div`
  margin-bottom: 5px;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
`;

const Title = styled.h3`
  font-size: 13.5px;
  font-weight: 700;
`;

const Subtitle = styled.span`
  font-weight: 400;
  margin-left: 10px;
`;

const Meta = styled.div`
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;

  a {
    color: var(--link);
    margin-right: 10px;
  }
`;

const CompactItem = ({ title, subtitle, period, link, text }) => (
  <ItemContainer>
    <TitleRow>
      <Title>
        {title}
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Title>
      <Meta>
        {link && (
          <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
        )}
        {period}
      </Meta>
    </TitleRow>
    {text && <p>{text}</p>}
  </ItemContainer>
);

export default CompactItem;
