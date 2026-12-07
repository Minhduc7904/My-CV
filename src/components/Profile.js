import React from 'react';
import styled from 'styled-components';

const Summary = styled.p`
  font-size: 13.5px;
  margin-bottom: 8px;
`;

const Profile = ({ summary }) => <Summary>{summary}</Summary>;

export default Profile;
