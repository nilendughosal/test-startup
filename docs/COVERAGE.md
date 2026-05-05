# Code Coverage

We maintain minimum code coverage thresholds to ensure code quality and reduce bugs.

## Coverage Targets

| Level | Minimum |
|-------|---------|
| Branches | 70% (80% for src/) |
| Functions | 70% (80% for src/) |
| Lines | 70% (80% for src/) |
| Statements | 70% (80% for src/) |

## Viewing Coverage Reports

### Locally
```bash
npm run test -- --coverage
open apps/backend/coverage/index.html
```

### In GitHub
- Coverage comments appear on pull requests
- Historical coverage available on Codecov dashboard
- Coverage badge in README shows current coverage

## Increasing Coverage

1. Run tests with coverage: `npm run test -- --coverage`
2. Open `coverage/index.html` to view report
3. Add tests for uncovered lines
4. Push changes - GitHub Actions verifies coverage threshold

## CI/CD Integration

- Tests run on every push and PR
- Coverage reports uploaded to Codecov
- Pull requests show coverage change
- Fails if coverage drops below threshold

## Tools

- **Jest**: Test runner with coverage support
- **Codecov**: Cloud coverage tracking and analysis
- **lcov-reporter**: Adds coverage comments to PRs

