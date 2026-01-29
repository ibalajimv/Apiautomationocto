#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const ReportGenerator = require('../utils/reportGenerator');

const REPORTS_DIR = path.join(process.cwd(), 'reports');

function listReports() {
  if (!fs.existsSync(REPORTS_DIR)) {
    console.log('❌ No reports directory found. Run tests first to generate reports.');
    return;
  }

  const files = fs.readdirSync(REPORTS_DIR)
    .filter(file => file.endsWith('.json') && file !== 'run-history.json')
    .map(file => {
      const filePath = path.join(REPORTS_DIR, file);
      const stats = fs.statSync(filePath);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      
      return {
        file,
        path: filePath,
        date: stats.mtime,
        data,
      };
    })
    .sort((a, b) => b.date - a.date);

  if (files.length === 0) {
    console.log('❌ No test run reports found.');
    return;
  }

  console.log('\n📊 Available Test Run Reports:\n');
  files.forEach((report, index) => {
    const passRate = report.data.summary.total > 0
      ? ((report.data.summary.passed / report.data.summary.total) * 100).toFixed(2)
      : 0;

    console.log(`${index + 1}. ${report.file}`);
    console.log(`   Run ID: ${report.data.runId}`);
    console.log(`   Date: ${report.date.toLocaleString()}`);
    console.log(`   Status: ${report.data.status}`);
    console.log(`   Results: ${report.data.summary.passed}/${report.data.summary.total} passed (${passRate}%)`);
    console.log(`   Duration: ${ReportGenerator.formatDuration(report.data.duration)}`);
    console.log('');
  });

  return files;
}

function viewLatestReport() {
  const latestPath = path.join(REPORTS_DIR, 'latest-run.json');
  
  if (!fs.existsSync(latestPath)) {
    console.log('❌ No latest report found. Run tests first.');
    return;
  }

  const runData = JSON.parse(fs.readFileSync(latestPath, 'utf8'));
  console.log(ReportGenerator.generateSummary(runData));
  
  return runData;
}

function viewReport(fileName) {
  const filePath = path.join(REPORTS_DIR, fileName);
  
  if (!fs.existsSync(filePath)) {
    console.log(`❌ Report file not found: ${fileName}`);
    return;
  }

  const runData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(ReportGenerator.generateSummary(runData));
  
  return runData;
}

function generateHTMLReport(fileName = null) {
  let runData;
  
  if (fileName) {
    const filePath = path.join(REPORTS_DIR, fileName);
    if (!fs.existsSync(filePath)) {
      console.log(`❌ Report file not found: ${fileName}`);
      return;
    }
    runData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } else {
    const latestPath = path.join(REPORTS_DIR, 'latest-run.json');
    if (!fs.existsSync(latestPath)) {
      console.log('❌ No latest report found. Run tests first.');
      return;
    }
    runData = JSON.parse(fs.readFileSync(latestPath, 'utf8'));
  }

  const htmlFileName = `report-${runData.runId}.html`;
  const htmlPath = path.join(REPORTS_DIR, htmlFileName);
  
  ReportGenerator.generateHTMLReport(runData, htmlPath);
  console.log(`\n✅ HTML report generated: ${htmlPath}`);
  console.log(`   Open in browser: file://${htmlPath}`);
}

function viewHistory() {
  const historyPath = path.join(REPORTS_DIR, 'run-history.json');
  
  if (!fs.existsSync(historyPath)) {
    console.log('❌ No run history found.');
    return;
  }

  const history = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
  
  console.log('\n📈 Test Run History (Last 20 runs):\n');
  
  history.slice(0, 20).forEach((run, index) => {
    const passRate = run.summary.total > 0
      ? ((run.summary.passed / run.summary.total) * 100).toFixed(2)
      : 0;

    console.log(`${index + 1}. ${run.runId}`);
    console.log(`   Date: ${new Date(run.startTime).toLocaleString()}`);
    console.log(`   Status: ${run.status}`);
    console.log(`   Results: ${run.summary.passed}/${run.summary.total} passed (${passRate}%)`);
    console.log(`   Duration: ${ReportGenerator.formatDuration(run.duration)}`);
    console.log('');
  });
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'list':
    case 'ls':
      listReports();
      break;

    case 'latest':
      viewLatestReport();
      break;

    case 'view':
      if (args[1]) {
        viewReport(args[1]);
      } else {
        console.log('Usage: node scripts/view-reports.js view <filename>');
      }
      break;

    case 'html':
      generateHTMLReport(args[1] || null);
      break;

    case 'history':
      viewHistory();
      break;

    case 'help':
    case '--help':
    case '-h':
      console.log(`
Test Run Report Viewer

Usage: node scripts/view-reports.js <command> [options]

Commands:
  list, ls              List all available reports
  latest                View latest test run summary
  view <filename>       View specific report summary
  html [filename]       Generate HTML report (default: latest)
  history               View run history (last 20 runs)
  help                  Show this help message

Examples:
  node scripts/view-reports.js list
  node scripts/view-reports.js latest
  node scripts/view-reports.js view test-run-2024-01-01.json
  node scripts/view-reports.js html
  node scripts/view-reports.js history
      `);
      break;

    default:
      if (!command) {
        viewLatestReport();
      } else {
        console.log(`Unknown command: ${command}`);
        console.log('Run "node scripts/view-reports.js help" for usage information.');
      }
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { listReports, viewLatestReport, viewReport, generateHTMLReport, viewHistory };
