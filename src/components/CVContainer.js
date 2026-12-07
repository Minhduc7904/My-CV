import React from 'react';
import styled from 'styled-components';

// One A4 sheet: 210mm x 297mm. Screen and print share the same padding so the
// preview matches the printed page.
const Page = styled.main`
  width: 210mm;
  min-height: 297mm;
  padding: 9mm 13mm;
  background: white;
  box-shadow: 0 1px 8px rgba(31, 35, 48, 0.18);
  color: var(--ink);
  font-family: var(--sans);
  font-size: 13.5px;
  line-height: 1.35;

  @media print {
    min-height: 296mm;
    box-shadow: none;
  }
`;

const CVContainer = ({ children }) => <Page className="cv-wrapper">{children}</Page>;

export default CVContainer;
