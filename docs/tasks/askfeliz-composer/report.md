# Ask Feliz composer

Adapted the [Bolt section 01](https://21st.dev/community/sites/bolt.new?section=01-section) interaction pattern to the existing dark PENCIL prompt. The original hero and typewriter remain. The new menus use the existing Radix and button components with project model artwork, PRO gating, a style selection and quick answer or project plan modes.

The app remains a local demo. It accepts one local text file up to 32 KB, adds a Figma URL without fetching its contents, and uses templates for enhancement and planning. Style selection adds context to the prompt. No new model, design service, database, billing system or quota is connected. Fixed the initial message reset and localized hydration order. The draggable attribute is explicit on the relevant shared header and footer images to match the existing image protection behavior.

## Verification

The browser exercise covers desktop, Arabic mobile and 320px English, dropdown geometry, keyboard submission, model choice, restricted access, Figma link insertion, file validation, local file inclusion and the three-step demo reply. See evidence/afprompt.log and screenshots. Captures from the interaction test predate the final shared image attribute adjustment. Separate hydration logs cover initial rendering. TypeScript and ESLint results are in check0.log and check1.log. This task does not claim a full production build.
