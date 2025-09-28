import React from "react";

const CompletedRow = ({ title, date }) => (
  <div className="ci-completed-row">
    <div className="ci-dot" aria-hidden>✔</div>
    <div className="ci-completed-main">
      <div className="ci-completed-title">{title}</div>
      <div className="ci-completed-sub">Completed {date}</div>
    </div>
    <div className="ci-task-caret">›</div>
  </div>
);

export default function RecentlyCompleted() {
  return (
    <section className="ci-card">
      <header className="ci-card-header">
        <h3>Recently Completed</h3>
        <button className="ci-icon-btn" title="View all">›</button>
      </header>
      <CompletedRow
        title="Conduct Site Visit – Cherokee Avenue"
        date="Feb 25, 2024"
      />
    </section>
  );
}