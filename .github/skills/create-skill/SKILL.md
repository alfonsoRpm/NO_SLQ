---
name: create-skill
user-invocable: true
description: "Guide the creation of a workspace skill file (SKILL.md) for custom VS Code agent workflows."
---

# Create Skill

## Purpose
Create or update a repository-scoped VS Code skill file by extracting the workflow, choosing the right file type, and validating the result.

## When to use
- You need a reusable workflow for a project-specific task.
- You want a manifest-style skill file for `.github/skills/<name>/SKILL.md`.
- You want to standardize how custom skills are created in this workspace.

## Workflow

1. Confirm the requested outcome and whether the skill should be workspace-scoped or user-scoped.
2. Choose a clear skill name and a precise `description` that includes trigger keywords.
3. Create or update `.github/skills/<name>/SKILL.md`.
4. Add YAML frontmatter with `name`, `user-invocable`, and `description`.
5. Write the body as a concrete workflow:
   - goal
   - when to use
   - step-by-step process
   - quality checks
6. Validate the file path and YAML syntax.
7. Recommend example prompts and related customization files if useful.

## Quality checklist
- `name` matches the skill folder name.
- `user-invocable` is `true` for chat-triggered skills.
- `description` is actionable and keyword-rich.
- frontmatter uses valid YAML and no tabs.
- file path is `.github/skills/<name>/SKILL.md` for workspace skills.
- body clearly describes steps and acceptance criteria.

## Example prompts
- `/create-skill create a skill that audits frontend HTML and CSS`
- `/create-skill draft a skill for backend API review`
- `/create-skill build a reusable skill for repo onboarding`
