# Test Run Reports

This directory contains test run reports generated automatically after each test execution.

## Files

- `latest-run.json` - Latest test run data (updated after each run)
- `test-run-*.json` - Individual test run reports with timestamps
- `run-history.json` - History of last 100 test runs
- `report-*.html` - HTML reports (generated on demand)

## Viewing Reports

### View Latest Report
```bash
npm run reports:view
```

### List All Reports
```bash
npm run reports:list
```

### Generate HTML Report
```bash
npm run reports:html
```

### View Run History
```bash
npm run reports:history
```

### View Specific Report
```bash
node scripts/view-reports.js view test-run-2024-01-01.json
```

## Report Structure

Each report contains:
- **Run ID** - Unique identifier for the run
- **Start/End Time** - Timestamps
- **Duration** - Total execution time
- **Status** - Overall run status
- **Summary** - Total, passed, failed, skipped counts
- **Tests** - Detailed test results
- **Suites** - Suite-level statistics
- **Metadata** - Environment and configuration info

## Automatic Tracking

Reports are automatically generated when you run:
- `npm test`
- `npm run test:api`
- `npm run test:smoke`
- Any Playwright test command

The custom reporter tracks:
- Test results (passed/failed/skipped)
- Execution times
- Test metadata (tags, annotations)
- Suite statistics
- Error details
- Run history

