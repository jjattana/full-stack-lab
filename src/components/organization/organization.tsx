import React from 'react';
import organizationData from '../../data/organisation.json';

function OrganizationPage() {
  return (
    <div>
      <h1>Organization Roles</h1>

      {organizationData.map((role, index) => (
        <div key={index}>
          <h3>{role.title}</h3>
          <p>{role.description}</p>
        </div>
      ))}
    </div>
  );
}

export default OrganizationPage;
