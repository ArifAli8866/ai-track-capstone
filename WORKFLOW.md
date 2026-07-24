# AI Workflow Comparison

## Feature

For this exercise, I implemented a **Settings Form** with user profile fields and validation. The goal was to compare two different AI-assisted development workflows rather than compare coding ability.

## Round One – Vague Prompt

In the first round, I used a single vague prompt:

> "Build a settings form in React."

I accepted the generated code with minimal changes and committed it to the `ai-vague` branch. While the AI produced a working form, it lacked several important features. Validation was either missing or incomplete, accessibility considerations were limited, and there were no automated tests. I also had to spend additional time reviewing the generated code manually to identify issues.

## Round Two – Detailed Prompt

For the second round, I started a completely new AI session and used a detailed prompt. I specified the project requirements, requested React Hook Form with Zod validation, defined expected behavior, required accessibility improvements, and asked the AI to explain its implementation plan before writing code. I also instructed the AI to generate tests and review its own implementation after completing the feature.

The resulting implementation was significantly more structured. Validation was more comprehensive, error messages were clearer, and the generated code followed a more consistent organization. Because verification was part of the workflow, I spent less time manually reviewing the code.

## Comparison

Comparing the two branches showed that prompt quality directly affected the quality of the generated code. The detailed prompt produced code that was easier to review, included better validation, handled more edge cases, and was closer to production quality. Although writing the detailed prompt required more effort at the beginning, the overall development process was faster because fewer corrections were needed afterward.

## AI Mistake I Caught

One issue I identified during review was **[replace with the actual issue you found, for example: "the form accepted usernames containing only whitespace because input values were not trimmed before validation."]** After identifying the problem, I updated the validation logic to handle this edge case correctly.

## Lessons Learned

This exercise demonstrated that effective AI-assisted development depends on providing clear requirements, constraints, and verification steps. A detailed prompt combined with planning, testing, and code review produced a higher-quality result than relying on a single vague prompt. Going forward, I plan to use structured prompts and verification loops for all major project features instead of accepting the first generated solution.
