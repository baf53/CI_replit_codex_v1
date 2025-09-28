import React from "react";

const PersonRow = ({ name, role, assigned = 0, completed = 0 }) => (
  <div className="ci-person-row">
    <div className="ci-person-left">
      <div className="ci-avatar" aria-hidden>👤</div>
      <div>
        <div className="ci-person-name">{name}</div>
        <div className="ci-person-role">{role}</div>
      </div>
    </div>
    <div className="ci-person-right">
      <div className="ci-kpi"><strong>{assigned}</strong> assigned</div>
      <div className="ci-kpi muted"><strong>{completed}</strong> completed</div>
    </div>
  </div>
);

export default function TeamAssignmentOverview() {
  const people = [
    { name: "Sarah Johnson", role: "Executive Director", assigned: 1, completed: 0 },
    { name: "Marcus Rodriguez", role: "Program Manager", assigned: 2, completed: 0 },
    { name: "Jennifer Chen", role: "Data Analyst", assigned: 1, completed: 0 },
    { name: "David Thompson", role: "Site Coordinator", assigned: 0, completed: 1 },
    { name: "Lisa Park", role: "Financial Analyst", assigned: 1, completed: 0 },
  ];
  return (
    <section className="ci-card">
      <header className="ci-card-header">
        <h3>Team Assignment Overview</h3>
        <button className="ci-icon-btn" title="Manage team">👥</button>
      </header>
      <div className="ci-list">
        {people.map((p) => (
          <PersonRow key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}