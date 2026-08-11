# Mixpanel analytics

Werbens browser analytics live in `frontend/src/analytics`. The browser SDK intentionally sends no prompt text, phone number, form input, email address, or generated content.

## Core events

| Journey | Events |
| --- | --- |
| Acquisition | `Page Viewed`, `Feature Viewed`, `CTA Clicked` |
| Authentication | `Login Started`, `OTP Requested`, `Login Completed`, `Login Failed` |
| Activation | `Onboarding Started`, `Onboarding Step Completed`, `Onboarding Completed`, `Onboarding Failed` |
| Product value | `Content Generation Started`, `Content Generation Completed`, `Content Generation Failed` |
| Publishing | `Post Published`, `Post Publish Failed`, `Post Scheduled`, `Post Schedule Failed` |
| Supporting workflows | `Workflow Started`, `Workflow Completed`, `Workflow Failed`, `Report Downloaded` |
| Conversion | `Country Changed`, `Plan Selected` |
| Portfolio | `Portfolio Category Selected`, `Portfolio Media Started`, `Portfolio Media Completed` |
| Integrations | `Social Account Connection Started`, `Social Account Connection Completed`, `Social Account Connection Failed` |

Browser requests use IP enrichment, so Mixpanel populates City, Region, and Country. User identity uses only the internal Werbens user ID.

## Recommended board

Create a **Werbens Product Health** board with these reports:

1. Daily and weekly active users: unique users of `Feature Viewed`, segmented by `feature`.
2. Geography: unique users of `Page Viewed`, segmented by Mixpanel City and Country.
3. Activation funnel: `Login Started` > `Login Completed` > `Onboarding Started` > `Onboarding Completed` > `Content Generation Completed`.
4. Generation reliability: `Content Generation Completed` versus `Content Generation Failed`, segmented by `mode` and `error_type`.
5. Generation latency: median and 95th percentile of `duration_ms` on `Content Generation Completed`.
6. Pricing intent: `Feature Viewed` where `feature` is Pricing or Packages > `Plan Selected`, segmented by `offering`, `plan`, and `country`.
7. Portfolio engagement: category selection > media start > media completion, segmented by `category`.
8. Social connection funnel: connection started > completed, segmented by `platform`; failures segmented by `error_type`.
9. Publishing health: `Post Published` versus `Post Publish Failed`, segmented by `platform` and `delivery_state`.
10. Workflow reliability: `Workflow Completed` versus `Workflow Failed`, segmented by `workflow` and `action`.

Exclude `test_event = true` and `environment = verification` from production reports.

## Verification

From `frontend`, run:

```bash
npm run analytics:verify
```

This sends one marked test instance of every core event. It validates ingestion without creating fake production KPIs.
