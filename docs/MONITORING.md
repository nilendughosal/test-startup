# Monitoring and Logging Infrastructure

This document describes the monitoring, logging, and observability setup for the application.

## Overview

We use a multi-layered approach to monitor application health and performance:

1. **Application Logging** - Structured logs from code
2. **Cloud Logging** - Centralized log aggregation (AWS CloudWatch)
3. **Metrics** - Performance and business metrics
4. **Error Tracking** - Centralized error reporting
5. **Alerting** - Automated notifications for issues

## Application Logging

### Structured Logging

All logs use JSON format for easy parsing and analysis:

```typescript
// Good: Structured logging
logger.info('User login', {
  userId: '123',
  email: 'user@example.com',
  timestamp: new Date().toISOString()
});

// Avoid: Unstructured logging  
logger.info('User 123 logged in');
```

### Log Levels

| Level | Usage | Environment |
|-------|-------|-------------|
| `error` | Application errors | All environments |
| `warn` | Potential issues | All environments |
| `info` | Important events | All environments |
| `debug` | Debugging information | Development only |
| `trace` | Detailed tracing | Development only |

### Log Format

```typescript
{
  "timestamp": "2026-05-05T14:00:00Z",
  "level": "info",
  "service": "backend",
  "message": "User login successful",
  "userId": "user-123",
  "email": "user@example.com",
  "duration": 145,
  "traceId": "abc-def-123"
}
```

## CloudWatch Integration

### Log Groups

```
/company/production/backend
/company/production/frontend
/company/staging/backend
/company/staging/frontend
```

### Metric Collection

- Request count
- Response time
- Error rate
- Database query duration
- Cache hit rate

### Cloudwatch Dashboards

Create dashboards to visualize:
- Error rate over time
- API response latency
- Database performance
- Memory and CPU usage
- Request throughput

## Metrics

### Application Metrics

```typescript
// Record custom metrics
metrics.recordMetric('user.login', 1, 'count');
metrics.recordMetric('api.response_time', duration, 'milliseconds');
metrics.recordMetric('database.query_time', queryTime, 'milliseconds');
```

### Business Metrics

- Active user count
- Feature usage
- Conversion rate
- Revenue metrics

## Error Tracking

See ALERTING.md for error tracking integration.

## Local Development Logging

```bash
# View all logs
docker-compose logs

# View backend logs only
docker-compose logs backend

# Follow logs in real-time
docker-compose logs -f backend

# View last 100 lines
docker-compose logs --tail=100 backend
```

## Performance Monitoring

### Key Metrics to Track

1. **Response Time**
   - Target: <200ms for 95th percentile
   - Alert if: >500ms

2. **Error Rate**
   - Target: <0.1%
   - Alert if: >1%

3. **Uptime**
   - Target: 99.5%
   - Alert if: <99%

4. **Database Performance**
   - Target: <50ms for queries
   - Alert if: >200ms

5. **Cache Hit Rate**
   - Target: >80%
   - Alert if: <50%

## Alerting Rules

Alert when:
- Error rate > 1%
- Response time > 500ms
- Service unavailable for > 5 minutes
- Database unavailable
- Memory usage > 90%
- Disk usage > 80%

## Security Logging

Log all security-related events:

```typescript
// Authentication events
logger.info('Authentication attempt', { userId, method, success });

// Authorization failures
logger.warn('Authorization denied', { userId, resource, action });

// Suspicious activity
logger.error('Suspicious activity detected', { userId, event, details });

// Data access
logger.info('Data exported', { userId, dataType, recordCount });
```

**Never log:**
- Passwords or API keys
- Credit card numbers
- Personal identification numbers
- Sensitive user data

## Log Retention

- Production: 30 days
- Staging: 14 days
- Development: 7 days

## Troubleshooting

### Application not logging

1. Check log level configuration
2. Verify CloudWatch IAM permissions
3. Ensure logger initialization in app startup

### Missing metrics

1. Verify metrics are being recorded
2. Check CloudWatch metric namespace
3. Review custom metric configuration

### High log volume

1. Review log levels (reduce DEBUG logging)
2. Check for log loops
3. Consider sampling high-frequency logs

