import React from 'react';
import ReactECharts from 'echarts-for-react';
import './DashboardCarousel.css';

const healthScoreOption = {
  series: [
    {
      type: 'gauge',
      startAngle: 180,
      endAngle: 0,
      min: 0,
      max: 100,
      axisLine: {
        lineStyle: {
          width: 32,
          color: [
            [0.7, '#228B22'],
            [1, '#eee']
          ]
        }
      },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
      pointer: {
        show: false
      },
      detail: {
        valueAnimation: true,
        fontSize: 28,
        offsetCenter: [0, '10%'],
        formatter: '{value}'
      },
      data: [{ value: 61 }]
    }
  ]
};

const metrics = [
  { title: 'Monthly Recurring Revenue', value: '$579,167', subtitle: '5% more than last week' },
  { title: 'Gross Profit Margin', value: '68.0%', subtitle: '14% more than last week' },
  { title: 'Customer Lifetime Value', value: '$36,000', subtitle: '5% more than last week' },
  { title: 'Total Annual Revenue', value: '$10,000,000', subtitle: '12% more than last week' },
  { title: 'New Clients Acquired This Year', value: '120', subtitle: '0.5% less than last week' },
  { title: 'Financial Reporting Tool Usage', value: '88.0%', subtitle: 'of clients' },
  { title: 'Customer Acquisition Cost', value: '$3,000', subtitle: '3.5% more than last week' },
  { title: 'Total Invoices Owed', value: '$420,000', subtitle: '2% more than last month' },
  { title: 'LTV:CAC Ratio', value: '12.0', subtitle: '' },
  { title: 'Total Number of Clients', value: '300', subtitle: '4% more than last week' },
  { title: 'Churn Rate', value: '4.5%', subtitle: '0.135% more than last week' }
];

const tasks = [
  {
    title: 'Client Profitability Analysis',
    description: 'Analyze the LTV:CAC ratio (4.5:1) across different client segments to identify the most profitable service offerings. Adjust marketing spend if acquisition costs rise above $2,400 per client.',
    details: 'Quarterly Review (Next: Dec 15) • Business Development Team'
  },
  {
    title: 'Outstanding Invoices Collection Strategy',
    description: 'Reduce $725,000 in total invoices owed by implementing a new collection strategy. Prioritize invoices over 90 days overdue and set up automated payment reminders for late clients.',
    details: 'Ongoing (Weekly review every Friday) • Accounts Receivable Team'
  }
];

const DashboardCarousel = () => {
  // For demo, only one slide. Add carousel logic for multiple slides if needed.
  return (
    <div className="dashboard-background">
      <div className="dashboard-carousel">
        <div className="dashboard-row">
          <div className="dashboard-health-score">
            <h3>Health Score</h3>
            <ReactECharts option={healthScoreOption} style={{ height: 340, width: 400 }} />
            <div className="health-score-label">
              <div className="score"></div>
              <div className="score-change">21% increase over last month</div>
              <div className="score-status good">Good</div>
            </div>
          </div>
          <div className="dashboard-tasks">
            <h3>Tasks Due</h3>
            <div className="tasks-list">
              {tasks.map((task, idx) => (
                <div className="task-item" key={idx}>
                  <input type="checkbox" className="task-checkbox" />
                  <div style={{ flex: 1 }}>
                    <strong>{task.title}</strong>
                    <div>{task.description}</div>
                    <div className="task-details">{task.details}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="dashboard-metrics">
          {(() => {
            const rows = [];
            for (let i = 0; i < metrics.length; i += 4) {
              const rowMetrics = metrics.slice(i, i + 4);
              // If last row and only 3 metrics, span last metric
              if (rowMetrics.length === 3 && i + 4 >= metrics.length) {
                rows.push(
                  <div className="metrics-row" key={i}>
                    {rowMetrics.map((metric, idx) => (
                      <div
                        className={
                          idx === 2 ? 'metric-card metric-card-span2' : 'metric-card'
                        }
                        key={idx}
                      >
                        <div className="metric-title">{metric.title}</div>
                        <div className="metric-value">{metric.value}</div>
                        <div className="metric-subtitle">{metric.subtitle}</div>
                      </div>
                    ))}
                  </div>
                );
              } else {
                rows.push(
                  <div className="metrics-row" key={i}>
                    {rowMetrics.map((metric, idx) => (
                      <div className="metric-card" key={idx}>
                        <div className="metric-title">{metric.title}</div>
                        <div className="metric-value">{metric.value}</div>
                        <div className="metric-subtitle">{metric.subtitle}</div>
                      </div>
                    ))}
                  </div>
                );
              }
            }
            return rows;
          })()}
        </div>
      </div>
    </div>
  );
};

export default DashboardCarousel;
