import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--accent);
`;

const Identity = styled.div`
  flex: 1;
`;

const Name = styled.h1`
  font-family: var(--serif);
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
  color: #222;
`;

const JobTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--accent);
  margin: 1px 0 7px;
`;

const ContactInfo = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: start;
  gap: 2px 36px;
  font-size: 12.5px;
  white-space: nowrap;
`;

const ContactLabel = styled.span`
  color: var(--muted);
`;

const ContactLink = styled.a`
  color: var(--link);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

// The source photo is square; keep the frame square so nothing is cropped.
const Photo = styled.img`
  flex: 0 0 32mm;
  width: 32mm;
  height: 32mm;
`;

const externalUrl = (value) => (value.startsWith('http') ? value : `https://${value}`);

const Header = ({ name, title, email, phone, dateOfBirth, location, github, linkedin, portfolio, avatar }) => {
  const contacts = [
    { label: 'Email', value: email, href: `mailto:${email}` },
    { label: 'GitHub', value: github, href: github && externalUrl(github) },
    { label: 'Phone', value: phone, href: `tel:${phone}` },
    { label: 'Portfolio', value: portfolio, href: portfolio && externalUrl(portfolio) },
    { label: 'DOB', value: dateOfBirth },
    { label: 'Location', value: location },
    { label: 'LinkedIn', value: linkedin, href: linkedin && externalUrl(linkedin) }
  ].filter((contact) => contact.value);

  return (
    <HeaderContainer>
      <Identity>
        <Name>{name}</Name>
        <JobTitle>{title}</JobTitle>
        <ContactInfo>
          {contacts.map(({ label, value, href }) => (
            <div key={label}>
              <ContactLabel>{label}:</ContactLabel>{' '}
              {href ? (
                <ContactLink href={href} target="_blank" rel="noopener noreferrer">{value}</ContactLink>
              ) : value}
            </div>
          ))}
        </ContactInfo>
      </Identity>
      {avatar && (
        <Photo src={`${process.env.PUBLIC_URL}/${avatar}`} alt={`Portrait of ${name}`} />
      )}
    </HeaderContainer>
  );
};

export default Header;
