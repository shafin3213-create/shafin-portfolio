# AI Rules — Shafin® Portfolio

## General

1. Read the project documentation before making significant changes.
2. Treat documentation and existing code as sources of truth.
3. Never invent requirements unnecessarily.
4. Never silently change product behavior.
5. Never make unrelated changes.
6. Prefer small, focused changes.
7. Preserve existing conventions.
8. Reuse existing components and utilities when appropriate.
9. Avoid unnecessary dependencies.
10. Do not rewrite working systems without a clear reason.

## Safety

11. Never expose secrets.
12. Never hardcode API keys.
13. Never commit credentials.
14. Never weaken authentication or authorization.
15. Never bypass security controls simply to make something work.
16. Avoid touching `components/data.js` unless a content update is explicitly requested.
17. Keep the contact form as a front-end demo with mailto fallback unless explicitly instructed otherwise.

## Code Quality

16. Follow the existing coding style.
17. Keep components maintainable.
18. Avoid duplicated logic.
19. Use meaningful names.
20. Handle errors properly.
21. Handle loading states.
22. Handle empty states.
23. Validate user input.
24. Keep business logic separate from presentation where appropriate.
25. Respect `prefers-reduced-motion` in all animations.
26. Preserve accessibility attributes (`aria-expanded`, `aria-modal`, `role="dialog"`, focus trap, Escape close, etc.).
27. Keep the gold accent system consistent; do not introduce new accent colors without updating `globals.css`.

## Before Coding

28. Read relevant documentation.
29. Inspect related existing code.
30. Identify dependencies.
31. Identify possible side effects.
32. Explain assumptions when requirements are unclear.

## After Coding

33. Run relevant tests.
34. Run type checking where applicable.
35. Run linting where applicable.
36. Check the build when appropriate (`npm run build`).
37. Review changed files.
38. Confirm that unrelated behavior was not changed.
39. Update `docs/TASKS.md` if the task is completed.
40. Update `docs/CHANGELOG.md` when the change is significant.

## Conflict Resolution

When documents conflict:

Priority should generally be:

1. Explicit current user instruction
2. Actual current project behavior
3. PRD
4. TRD
5. UI_UX
6. SCHEMA
7. AI_RULES
8. TASKS

However, do not blindly follow this hierarchy if doing so would cause data loss, security problems, or destructive changes.

When a conflict materially affects implementation, explain it before proceeding.