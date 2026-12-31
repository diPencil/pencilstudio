# Contact globe

Adapted [Adapty section 14](https://21st.dev/community/sites/adapty.io?section=14-section) for PENCIL. The local globe and pixel texture, arc geometry, spark timing and layout come from the referenced capture. The heading, city labels, Cairo hours, colors and four contact actions are localized for PENCIL. The prior hero file had uncommitted edits and remains untouched. The page now renders ContactGlobe instead.

The existing form still validates locally and changes its display state without sending data. No backend changes or external messages were part of this work.

## Verification

The browser test captures the hero, checks header clearance and motion preferences, records the link destinations and follows the form anchor. TypeScript, ESLint and governance logs are in evidence/check0.log, check1.log and check2.log. The type check uses the contact entry point. No full production build is claimed.
