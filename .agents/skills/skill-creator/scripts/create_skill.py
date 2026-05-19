#!/usr/bin/env python3
import os
import sys
import argparse
import re

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_]+', '-', text)
    return text

def create_skill(name, description, is_global, include_subdirs):
    # Validate name
    name_slug = slugify(name)
    if not name_slug:
        print("❌ Error: Invalid skill name. The name must contain letters, numbers, or hyphens.")
        sys.exit(1)
        
    if name_slug != name:
        print(f"⚠️  Converting skill name '{name}' to URL-friendly slug: '{name_slug}'")

    # Determine base directory
    if is_global:
        base_dir = os.path.expanduser("~/.gemini/antigravity/skills")
    else:
        base_dir = os.path.abspath("./.agents/skills")

    skill_dir = os.path.join(base_dir, name_slug)

    print(f"📂 Creating skill directory at: {skill_dir}")
    
    try:
        os.makedirs(skill_dir, exist_ok=True)
    except Exception as e:
        print(f"❌ Error creating directory: {e}")
        sys.exit(1)

    # Subdirectories
    if include_subdirs:
        subdirs = ["scripts", "examples", "resources"]
        for subdir in subdirs:
            subdir_path = os.path.join(skill_dir, subdir)
            os.makedirs(subdir_path, exist_ok=True)
            # Create a placeholder .gitkeep to keep empty directories tracked if in git
            with open(os.path.join(subdir_path, ".gitkeep"), "w") as f:
                pass
            print(f"   └─ Created subdirectory: {subdir}/")

    # SKILL.md template
    skill_md_path = os.path.join(skill_dir, "SKILL.md")
    
    title = name_slug.replace("-", " ").title()
    
    content = f"""---
name: {name_slug}
description: {description}
---

# {title} Skill

Provide a detailed description of what the '{name_slug}' skill does and what it accomplishes.

## When to use this skill

- List specific triggers or tasks where this skill should be active.
- Detail scenarios where this skill is most appropriate.
- Avoid using this skill when...

## How to use this skill

### Step 1: Initialization
- Explain how to prepare for the task.
- Detail any tools, files, or information required to start.

### Step 2: Implementation Workflow
- Detailed, step-by-step guidance on how to perform the work.
- Use checklists, code blocks, or decision trees.

### Step 3: Verification
- Specify how to test and verify that the skill was executed correctly.
- Provide a clear verification checklist.

## Best Practices
- Keep instructions focused.
- Ensure error checking is performed at each stage.
"""

    try:
        with open(skill_md_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"📝 Created SKILL.md at: {skill_md_path}")
        print("\n🎉 Skill successfully created! Ready for you to customize.")
    except Exception as e:
        print(f"❌ Error writing SKILL.md: {e}")
        sys.exit(1)

def main():
    parser = argparse.ArgumentParser(
        description="Bootstrap a new Antigravity Agent Skill.",
        formatter_class=argparse.RawDescriptionHelpFormatter
    )
    
    parser.add_argument("-n", "--name", help="Name of the skill (e.g. 'code-reviewer')")
    parser.add_argument("-d", "--description", help="Clear, third-person description of the skill")
    parser.add_argument("-g", "--global", action="store_true", dest="is_global", help="Create the skill globally in ~/.gemini/antigravity/skills/")
    parser.add_argument("-s", "--subdirs", action="store_true", default=True, help="Create standard subdirectories (scripts/, examples/, resources/)")
    parser.add_argument("-i", "--interactive", action="store_true", help="Run in interactive mode")

    args = parser.parse_args()

    # Interactive mode check
    if args.interactive or not args.name or not args.description:
        print("🛠️  Antigravity Skill Creator CLI 🛠️\n")
        
        name = args.name
        if not name:
            name = input("🔹 Enter skill name (e.g., unit-tester): ").strip()
            while not name:
                name = input("❌ Name cannot be empty. Enter skill name: ").strip()

        description = args.description
        if not description:
            description = input("🔹 Enter skill description (e.g., 'Generates unit tests for Python'): ").strip()
            while not description:
                description = input("❌ Description cannot be empty. Enter skill description: ").strip()

        is_global_input = input("🔹 Create globally? (y/N): ").strip().lower()
        is_global = is_global_input in ["y", "yes"]
        
        include_subdirs = args.subdirs
    else:
        name = args.name
        description = args.description
        is_global = args.is_global
        include_subdirs = args.subdirs

    create_skill(name, description, is_global, include_subdirs)

if __name__ == "__main__":
    main()
