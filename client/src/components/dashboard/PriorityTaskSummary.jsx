import React from "react";

const Tag = ({ label, tone = "neutral" }) => (
  <span className={`ci-tag ci-tag--${tone}`}>{label}</span>
);

const TaskRow = ({ title, sub, tone = "neutral" }) => (
  <div className={`ci-task-row ci-task-row--${tone}`}>
    <div className="ci-task-main">
      <div className="ci-task-title">{title}</div>
      {sub && <div className="ci-task-sub">{sub}</div>}
    </div>
    <div className="ci-task-meta">
      <Tag label={tone === "milestone" ? "milestone" : tone} tone={tone} />
      <span className="ci-task-caret">›</span>
    </div>
  </div>
);

export default function PriorityTaskSummary() {
  return (
    <section className="ci-card ci-priority">
      <header className="ci-card-header">
        <h3>Priority Task Summary</h3>
        <div className="ci-card-actions">
          <button className="ci-link">+ Add Task</button>
          <button className="ci-icon-btn" title="More">⋯</button>
        </div>
      </header>

      <div className="ci-section">
        <div className="ci-section-title">
          <span className="ci-emoji">📅</span> Due This Week (0)
        </div>
      </div>

      <div className="ci-section">
        <div className="ci-section-title">
          <span className="ci-emoji">❗</span> Overdue (4)
        </div>
        <TaskRow
          title="Complete HUD Grant Application"
          sub="Overdue since Mar 14, 2024"
          tone="high"
        />
        <TaskRow
          title="Budget Prep - Q1 Financial Review"
          sub="Overdue since Feb 29, 2024"
          tone="high"
        />
        <TaskRow
          title="Update Community Impact Metrics"
          sub="Overdue since Mar 9, 2024"
          tone="medium"
        />
        <TaskRow
          title="Coordinate with CDFI Partners"
          sub="Overdue since Mar 19, 2024"
          tone="low"
        />
      </div>

      <div className="ci-section">
        <div className="ci-section-title">
          <span className="ci-emoji">⭐</span> High-Impact Milestones (2)
        </div>
        <TaskRow
          title="Complete HUD Grant Application"
          sub="Oklahoma Housing Stability Program • 40h estimated"
          tone="milestone"
        />
        <TaskRow
          title="Budget Prep - Q1 Financial Review"
          sub="Organizational Operations • 16h estimated"
          tone="milestone"
        />
      </div>
    </section>
  );
}