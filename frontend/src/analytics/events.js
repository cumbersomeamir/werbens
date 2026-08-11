export const EVENTS = Object.freeze({
  PAGE_VIEWED: "Page Viewed",
  FEATURE_VIEWED: "Feature Viewed",
  CTA_CLICKED: "CTA Clicked",
  LOGIN_STARTED: "Login Started",
  OTP_REQUESTED: "OTP Requested",
  LOGIN_COMPLETED: "Login Completed",
  LOGIN_FAILED: "Login Failed",
  COUNTRY_CHANGED: "Country Changed",
  PLAN_SELECTED: "Plan Selected",
  PORTFOLIO_CATEGORY_SELECTED: "Portfolio Category Selected",
  PORTFOLIO_MEDIA_STARTED: "Portfolio Media Started",
  PORTFOLIO_MEDIA_COMPLETED: "Portfolio Media Completed",
  ONBOARDING_STARTED: "Onboarding Started",
  ONBOARDING_STEP_COMPLETED: "Onboarding Step Completed",
  ONBOARDING_COMPLETED: "Onboarding Completed",
  ONBOARDING_FAILED: "Onboarding Failed",
  CONTENT_GENERATION_STARTED: "Content Generation Started",
  CONTENT_GENERATION_COMPLETED: "Content Generation Completed",
  CONTENT_GENERATION_FAILED: "Content Generation Failed",
  POST_PUBLISHED: "Post Published",
  POST_PUBLISH_FAILED: "Post Publish Failed",
  POST_SCHEDULED: "Post Scheduled",
  POST_SCHEDULE_FAILED: "Post Schedule Failed",
  WORKFLOW_STARTED: "Workflow Started",
  WORKFLOW_COMPLETED: "Workflow Completed",
  WORKFLOW_FAILED: "Workflow Failed",
  REPORT_DOWNLOADED: "Report Downloaded",
  SOCIAL_CONNECTION_STARTED: "Social Account Connection Started",
  SOCIAL_CONNECTION_COMPLETED: "Social Account Connection Completed",
  SOCIAL_CONNECTION_FAILED: "Social Account Connection Failed",
  INSTRUMENTATION_VERIFIED: "Instrumentation Verified",
});

export const CORE_EVENT_NAMES = Object.freeze(Object.values(EVENTS));

export const ROUTE_FEATURES = Object.freeze({
  "/": "Home",
  "/accounts": "Accounts",
  "/analytics": "Analytics",
  "/automatic": "Automatic",
  "/create": "Create",
  "/feedback-loop": "Feedback Loop",
  "/ideation-engine": "Ideation Engine",
  "/login": "Login",
  "/onboarding": "Onboarding",
  "/packages": "Packages",
  "/portfolio": "Portfolio",
  "/post": "Post",
  "/pricing": "Pricing",
  "/reports": "Reports",
  "/templates": "Templates",
  "/youtube/comment-replier": "YouTube Comment Replier",
});

export function getFeatureForPath(pathname) {
  if (!pathname) return "Unknown";
  if (pathname.startsWith("/portfolio/")) return "Portfolio";
  if (pathname.startsWith("/solutions/")) return "SEO Solution Page";
  if (pathname.startsWith("/industries/")) return "SEO Industry Page";
  if (pathname.startsWith("/post/")) return "Post";
  return ROUTE_FEATURES[pathname] || "Other";
}
