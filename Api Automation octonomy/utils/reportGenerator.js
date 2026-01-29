const fs = require('fs');
const path = require('path');

class ReportGenerator {
  static generateHTMLReport(runData, outputPath) {
    const html = this.buildHTML(runData);
    
    try {
      fs.writeFileSync(outputPath, html, 'utf8');
      console.log(`✅ HTML report generated: ${outputPath}`);
      return true;
    } catch (error) {
      console.error('Error generating HTML report:', error);
      return false;
    }
  }

  static buildHTML(runData) {
    const statusColor = {
      passed: '#10b981',
      failed: '#ef4444',
      skipped: '#f59e0b',
      running: '#3b82f6',
    };

    const passRate = runData.summary.total > 0 
      ? ((runData.summary.passed / runData.summary.total) * 100).toFixed(2)
      : 0;

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Run Report - ${runData.runId}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: #f3f4f6;
            padding: 20px;
            color: #1f2937;
        }
        .container { max-width: 1200px; margin: 0 auto; }
        .header {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-bottom: 20px;
        }
        .header h1 { color: #111827; margin-bottom: 10px; }
        .header .run-id { color: #6b7280; font-size: 14px; }
        .summary {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 20px;
        }
        .summary-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .summary-card h3 {
            font-size: 12px;
            text-transform: uppercase;
            color: #6b7280;
            margin-bottom: 10px;
        }
        .summary-card .value {
            font-size: 32px;
            font-weight: bold;
            color: #111827;
        }
        .summary-card.passed .value { color: #10b981; }
        .summary-card.failed .value { color: #ef4444; }
        .summary-card.skipped .value { color: #f59e0b; }
        .summary-card.duration .value { color: #3b82f6; }
        .tests-section {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .tests-section h2 { margin-bottom: 20px; }
        .test-item {
            padding: 15px;
            border-left: 4px solid #e5e7eb;
            margin-bottom: 10px;
            background: #f9fafb;
            border-radius: 4px;
        }
        .test-item.passed { border-left-color: #10b981; }
        .test-item.failed { border-left-color: #ef4444; }
        .test-item.skipped { border-left-color: #f59e0b; }
        .test-title {
            font-weight: 600;
            margin-bottom: 5px;
        }
        .test-meta {
            font-size: 12px;
            color: #6b7280;
            margin-top: 5px;
        }
        .test-error {
            background: #fee2e2;
            padding: 10px;
            border-radius: 4px;
            margin-top: 10px;
            font-size: 12px;
            color: #991b1b;
        }
        .suites-section {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-top: 20px;
        }
        .suite-item {
            padding: 15px;
            border-bottom: 1px solid #e5e7eb;
        }
        .suite-item:last-child { border-bottom: none; }
        .badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
            margin-left: 10px;
        }
        .badge.passed { background: #d1fae5; color: #065f46; }
        .badge.failed { background: #fee2e2; color: #991b1b; }
        .badge.skipped { background: #fef3c7; color: #92400e; }
        .metadata {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            margin-top: 20px;
            font-size: 12px;
            color: #6b7280;
        }
        .metadata table { width: 100%; }
        .metadata td { padding: 5px 0; }
        .metadata td:first-child { font-weight: 600; width: 150px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Test Run Report</h1>
            <div class="run-id">Run ID: ${runData.runId}</div>
            <div class="run-id">Started: ${new Date(runData.startTime).toLocaleString()}</div>
            <div class="run-id">Duration: ${this.formatDuration(runData.duration)}</div>
        </div>

        <div class="summary">
            <div class="summary-card">
                <h3>Total Tests</h3>
                <div class="value">${runData.summary.total}</div>
            </div>
            <div class="summary-card passed">
                <h3>Passed</h3>
                <div class="value">${runData.summary.passed}</div>
            </div>
            <div class="summary-card failed">
                <h3>Failed</h3>
                <div class="value">${runData.summary.failed}</div>
            </div>
            <div class="summary-card skipped">
                <h3>Skipped</h3>
                <div class="value">${runData.summary.skipped}</div>
            </div>
            <div class="summary-card duration">
                <h3>Pass Rate</h3>
                <div class="value">${passRate}%</div>
            </div>
            <div class="summary-card duration">
                <h3>Duration</h3>
                <div class="value">${this.formatDuration(runData.summary.duration)}</div>
            </div>
        </div>

        <div class="tests-section">
            <h2>Test Results</h2>
            ${this.renderTests(runData.tests)}
        </div>

        <div class="suites-section">
            <h2>Suite Statistics</h2>
            ${this.renderSuites(runData.suites)}
        </div>

        <div class="metadata">
            <h2>Run Metadata</h2>
            <table>
                <tr><td>Node Version</td><td>${runData.metadata.nodeVersion}</td></tr>
                <tr><td>Platform</td><td>${runData.metadata.platform}</td></tr>
                <tr><td>Architecture</td><td>${runData.metadata.arch}</td></tr>
                <tr><td>Environment</td><td>${runData.metadata.environment}</td></tr>
                <tr><td>Command</td><td>${runData.metadata.command}</td></tr>
            </table>
        </div>
    </div>
</body>
</html>`;
  }

  static renderTests(tests) {
    if (tests.length === 0) {
      return '<p>No tests executed</p>';
    }

    return tests.map(test => {
      const errorHtml = test.error 
        ? `<div class="test-error"><strong>Error:</strong> ${this.escapeHtml(test.error.message)}</div>`
        : '';

      return `
        <div class="test-item ${test.status}">
            <div class="test-title">${this.escapeHtml(test.title)}</div>
            <div class="test-meta">
                File: ${this.escapeHtml(test.file)}:${test.line}
                <span class="badge ${test.status}">${test.status}</span>
                ${test.retries > 0 ? `<span class="badge">Retries: ${test.retries}</span>` : ''}
                ${test.tags.length > 0 ? test.tags.map(tag => `<span class="badge">${this.escapeHtml(tag)}</span>`).join('') : ''}
            </div>
            <div class="test-meta">Duration: ${this.formatDuration(test.duration)}</div>
            ${errorHtml}
        </div>
      `;
    }).join('');
  }

  static renderSuites(suites) {
    if (suites.length === 0) {
      return '<p>No suite data</p>';
    }

    return suites.map(suite => {
      const passRate = suite.total > 0 
        ? ((suite.passed / suite.total) * 100).toFixed(2)
        : 0;

      return `
        <div class="suite-item">
            <strong>${this.escapeHtml(suite.name)}</strong>
            <div style="margin-top: 5px; font-size: 12px; color: #6b7280;">
                Total: ${suite.total} | 
                Passed: <span style="color: #10b981;">${suite.passed}</span> | 
                Failed: <span style="color: #ef4444;">${suite.failed}</span> | 
                Skipped: <span style="color: #f59e0b;">${suite.skipped}</span> | 
                Pass Rate: ${passRate}% | 
                Duration: ${this.formatDuration(suite.duration)}
            </div>
        </div>
      `;
    }).join('');
  }

  static formatDuration(ms) {
    if (ms < 1000) return `${ms}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(2);
    return `${minutes}m ${seconds}s`;
  }

  static escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  static generateSummary(runData) {
    const passRate = runData.summary.total > 0 
      ? ((runData.summary.passed / runData.summary.total) * 100).toFixed(2)
      : 0;

    return `
Test Run Summary
================
Run ID: ${runData.runId}
Status: ${runData.status}
Started: ${new Date(runData.startTime).toLocaleString()}
Duration: ${this.formatDuration(runData.duration)}

Results:
  Total:   ${runData.summary.total}
  Passed:  ${runData.summary.passed} (${passRate}%)
  Failed:  ${runData.summary.failed}
  Skipped: ${runData.summary.skipped}
  Flaky:   ${runData.summary.flaky}

Suites: ${runData.suites.length}
${runData.suites.map(s => `  - ${s.name}: ${s.passed}/${s.total} passed`).join('\n')}
`;
  }
}

module.exports = ReportGenerator;
