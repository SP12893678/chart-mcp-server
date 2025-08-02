---
description: How to add or edit GitHub Copilot instructions in our project
applyTo: "*.instructions.md"
---
# GitHub Copilot Instructions Location

How to add new GitHub Copilot instructions to the project

1. Always place instruction files in PROJECT_ROOT/.github/instructions/:
    ```
    .github/instructions/
    ├── your-instruction-name.md
    ├── another-instruction.md
    └── ...
    ```

2. Follow the naming convention:
    - Use kebab-case for filenames
    - Always use .md extension
    - Make names descriptive of the instruction's purpose

3. Directory structure:
    ```
    PROJECT_ROOT/
    ├── .github/
    │   └── instructions/
    │       ├── your-instruction-name.md
    │       └── ...
    └── ...
    ```

4. Never place instruction files:
    - In the project root
    - In subdirectories outside .github/instructions
    - In any other location

5. GitHub Copilot instructions have the following structure:

````
# Instruction Title

Main content explaining the instruction with markdown formatting.

1. Step-by-step guidelines
2. Code examples
3. Best practices

Example:
```typescript
// Good example
function goodExample() {
  // Implementation following guidelines
}

// Bad example
function badExample() {
  // Implementation not following guidelines
}
```
````