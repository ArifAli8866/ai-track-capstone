# C[LAUDE.md](http://LAUDE.md)

## AI Development Rules

These rules should be followed whenever implementing new features in this project.

### 1. Plan Before Coding

Before generating code, explain the implementation plan, identify the files that will be modified, and describe how the solution fits into the existing project structure.

### 2. Use Project Standards

All forms must use **React Hook Form** together with **Zod** for validation. Avoid uncontrolled form inputs unless there is a documented reason.

### 3. Accessibility First

Every form control must have an associated label, meaningful validation messages, and appropriate accessibility attributes where necessary.

### 4. Verify Before Finishing

After implementation, review the generated code for bugs, edge cases, accessibility issues, and project consistency before considering the task complete.

### 5. Include Tests

Whenever practical, generate or update automated tests for new features and ensure they pass before submitting changes.

### 6. Follow Existing Project Structure

Reuse existing components, utilities, and styling conventions instead of introducing duplicate patterns or unnecessary dependencies.

### 7. Explain Assumptions

If requirements are unclear, explicitly state any assumptions instead of silently making implementation decisions.