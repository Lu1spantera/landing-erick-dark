---
name: skill-creator
description: Bootstraps, designs, and implements new agent skills. Use when the user requests a new skill or when you need to package a specific workflow into a reusable agent capability.
---

# Skill Creator

This skill enables the agent to systematically bootstrap, design, implement, and verify new agent skills. It ensures that all created skills adhere to the open standard (agentskills.io) and follow the official Antigravity folder structure, frontmatter format, and coding best practices.

## When to use this skill

- Use this skill when the user requests to create a new "skill" (habilidad) for the agent.
- Use this skill when you identify a recurring, complex, or highly specific task workflow that should be standardized as a reusable agent capability.
- Use this skill to extend or refine an existing skill by adding helper scripts, examples, or templates.

## Folder Structure Guidelines

All skills must be structured under one of the following directories:
1. **Workspace-specific:** `<workspace-root>/.agents/skills/<skill-name>/`
2. **Global (all workspaces):** `~/.gemini/antigravity/skills/<skill-name>/`

Inside the skill directory:
```
<skill-name>/
├── SKILL.md       # Required: Main instructions and frontmatter
├── scripts/       # Optional: Helper scripts (e.g. Python, Bash)
├── examples/      # Optional: Reference implementations/inputs/outputs
└── resources/     # Optional: Templates, assets, checklists
```

## How to create a skill

Follow this systematic step-by-step checklist:

### Step 1: Planning and Naming
1. Identify the primary goal of the skill.
2. Select a name for the skill using lowercase letters and hyphens (e.g., `unit-tester`, `data-cleaner`).
3. Write a clear, third-person description explaining *exactly* what the skill does and when the agent should use it. This description is used by the agent discovery system.

### Step 4: Bootstrapping the Structure
Use the helper script `create_skill.py` if available to generate the folder structure and template `SKILL.md` automatically.
Command:
```bash
python3 .agents/skills/skill-creator/scripts/create_skill.py --name <skill-name> --description "<description>"
```
If the script is not available, create the directories and files manually:
- Create the target folder.
- Create `SKILL.md` and write the YAML frontmatter.

### Step 3: Writing the SKILL.md Instructions
The `SKILL.md` is the primary source of truth for the skill. It should contain:
- **Title**: `# <Skill Title>`
- **Description**: What the skill accomplishes.
- **When to Use**: Clear list of scenarios where this skill is appropriate.
- **Detailed Workflow**: Step-by-step instructions. Use markdown lists, bold text, or decision trees. Be highly specific about the steps, commands, and tools to use.
- **Best Practices**: Performance tips, typical gotchas, edge cases to handle.
- **Checklist**: A final verification checklist for the agent before completing the task.

### Step 4: Adding Helper Scripts (Optional but Recommended)
If the skill requires executing complex operations, do not write large blocks of code in `SKILL.md`. Instead:
1. Create a script in the `scripts/` directory.
2. Use stable and cross-platform languages (Python 3 is highly recommended).
3. Ensure the script is executable (`chmod +x`).
4. Implement a robust command-line interface with clear arguments and a `--help` option.
5. Make the script safe to run, including input validation and error handling.

### Step 5: Providing Examples and Resources (Optional)
To help the agent understand the expected output:
- Put input/output examples in the `examples/` directory.
- Add templates, configuration files, or checklists to the `resources/` directory.

### Step 6: Verification
Verify that:
1. The `SKILL.md` contains valid YAML frontmatter at the very top (between `---` markers).
2. The description field is present and clearly states the purpose.
3. All helper scripts run without syntax errors and respond to `--help`.
