# Error Tracking and Alerting

This document describes how we track errors and alert the team to issues.

## Error Tracking

### Sentry Integration

We use Sentry for centralized error tracking and analysis.

**Sentry Project:**
- Frontend: `company-frontend`
- Backend: `company-backend`

### Error Reporting

```typescript
// Backend: Express middleware
import * as Sentry from "@sentry/node";

app.use(Sentry.Handlers.errorHandler());

app.get('/error', (req, res) => {
  try {
    // Code that might error
  } catch (error) {
    Sentry.captureException(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Frontend: React error boundary
import * as Sentry from "@sentry/react";

const SentryErrorBoundary = Sentry.withErrorBoundary(MyComponent, {
  fallback: <ErrorFallback />,
});
```

### Error Severity Levels

| Level | Severity | Response |
|-------|----------|----------|
| Fatal | Critical | Page down, immediate alert |
| Error | High | Major functionality broken |
| Warning | Medium | Degraded functionality |
| Info | Low | Informational only |

### Tagging Errors

```typescript
Sentry.captureException(error, {
  tags: {
    feature: 'authentication',
    severity: 'high',
    environment: 'production'
  },
  extra: {
    userId: '123',
    action: 'login',
    duration: 500
  }
});
```

## Alerting

### Alert Channels

1. **Slack** - Real-time notifications
2. **Email** - Critical issues
3. **PagerDuty** - On-call escalation
4. **SMS** - Critical infrastructure alerts

### Alert Rules

#### Critical (Immediate Page)
- Service completely unavailable
- Database down
- Authentication system down
- Payment processing failure
- Security incident

Example:
```
IF error_rate > 5% FOR 2 minutes
  THEN page on-call engineer
  AND send SMS to team lead
```

#### High (30-minute window)
- Error rate > 2% for 5 minutes
- Response time > 1 second for 5 minutes
- Failed deployments
- Certificate expiring in < 7 days

Example:
```
IF error_rate > 2% FOR 5 minutes
  THEN alert #engineering Slack
```

#### Medium (Next business day)
- Error rate > 0.5% for 15 minutes
- Slow queries (> 5 seconds)
- High memory usage (> 85%)
- Large queue backlog

### Slack Integration

Alerts posted to `#alerts` channel:

```
🚨 CRITICAL: Production API Down
Service: backend
Status: Unavailable
Duration: 2 minutes
Impact: All API requests failing
Action: Check deployment, restart service
```

### Alert Acknowledgement

1. Alert fires in Slack
2. Responder reacts with 👀 emoji
3. If not resolved in 30 minutes, escalate
4. Post resolution in thread

### On-Call Rotation

- Monday-Friday: 9 AM - 6 PM (business hours)
- After hours: Escalate to on-call engineer
- Weekends: On-call rotation

### Incident Response

When critical alert fires:

1. **Immediate (0-5 min):**
   - Acknowledge alert
   - Assess impact
   - Start investigation

2. **Mitigation (5-15 min):**
   - Deploy fix or rollback
   - Scale resources if needed
   - Update status

3. **Resolution (15+ min):**
   - Implement permanent fix
   - Deploy to production
   - Verify resolution

4. **Post-Incident (24 hours):**
   - Write incident summary
   - Identify root cause
   - Document lessons learned
   - Plan preventative measures

## Monitoring Dashboards

### Real-Time Dashboard
- Current error rate
- Active users
- API response time
- Database health
- Service status

### Historical Trends
- Error rate over week/month
- Performance trends
- Deployment impact
- Usage patterns

### Business Metrics
- Feature usage
- Conversion rates
- User retention
- Revenue impact

## Escalation

**Level 1:** Alert in Slack
- Timeout: 30 minutes

**Level 2:** Escalate to on-call engineer
- Timeout: 1 hour
- Method: Phone call

**Level 3:** Escalate to tech lead
- Timeout: 2 hours
- Method: Phone call

**Level 4:** Escalate to CTO
- Critical incidents
- Requires executive decision

## Maintenance

### Weekly
- [ ] Review error trends
- [ ] Check alert thresholds
- [ ] Update on-call schedule

### Monthly
- [ ] Incident review meeting
- [ ] Adjust alert sensitivity
- [ ] Update runbooks

### Quarterly
- [ ] Review monitoring strategy
- [ ] Identify gaps
- [ ] Update tooling

## Tools and Services

- **Error Tracking:** Sentry
- **Logging:** AWS CloudWatch
- **Metrics:** CloudWatch Metrics
- **Alerting:** CloudWatch Alarms + Slack
- **On-Call:** PagerDuty (future)
- **Status Page:** StatusPage.io (future)

