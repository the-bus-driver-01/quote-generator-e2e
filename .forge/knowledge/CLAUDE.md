# Knowledge Documentation Standards

When updating files in this directory, follow these guidelines:

## Architecture & Diagrams
- Include mermaid component diagrams showing package relationships
- Add sequence diagrams for multi-step flows (task execution, merge, etc.)
- Keep diagrams current — remove components that no longer exist

## File Formats
- **SUMMARY.md**: Executive overview, ≤150 lines. Readable by someone new to the project.
- **architecture.md**: Component map. Each section: Files, Purpose, Key interfaces, Added by TASK-ID.
- **modules/*.md**: Interface docs, data flow, usage examples. ≤2000 chars per file.
- **decisions/*.md**: ADR format — Context, Decision, Consequences.
- **patterns.md**: Coding conventions with examples.

## Quality
- Reference actual file paths (verify they exist)
- Remove entries for deleted components
- Update "Added by" / "Updated by" with your task ID
- Content should be useful for both humans reading docs and AI agents building the project
