# Interpreter in TypeScript

A from-scratch implementation of an interpreter for **Lox**, built in **TypeScript** as part of the [CodeCrafters Build Your Own Interpreter challenge](https://app.codecrafters.io/courses/interpreter).

The goal of this project is to understand how programming languages work under the hood by implementing the core stages of an interpreter step by step.

> **Status:** Work in progress. Features will be documented here as they are implemented.

## About the project

This project follows the interpreter-building concepts introduced in [Crafting Interpreters](https://craftinginterpreters.com/) by Robert Nystrom. The challenge focuses on building a tree-walk interpreter for the Lox language.

I was inspired to take on this project after seeing my friend Aditya Sutar build an interpreter in Go. I'm exploring the same area with TypeScript.

## What I'm learning

The implementation is being developed incrementally, with the following concepts on the roadmap:

- [ ] **Scanning / Lexical analysis** — convert source code into tokens.
- [ ] **Parsing** — turn tokens into a structured representation.
- [ ] **Abstract Syntax Tree (AST)** — represent expressions and statements.
- [ ] **Evaluation** — evaluate expressions and execute statements.
- [ ] **Runtime behaviour** — handle language features and runtime errors.

The checklist reflects the project's progress and will be updated as each part is implemented.

## Tech stack

- [TypeScript](https://www.typescriptlang.org/)
- [Bun](https://bun.sh/) — runtime and development tooling
- [CodeCrafters](https://codecrafters.io/) — challenge platform

## Getting started

### Prerequisites

- [Bun](https://bun.sh/docs/installation) installed
- Git

### Setup

```bash
git clone https://github.com/aakashmane15/interpreter-in-typescript.git
cd interpreter-in-typescript
bun install
```

### Run

The CodeCrafters launcher is:

```bash
./your_program.sh tokenize <path-to-file>
```

For local development, the package also provides:

```bash
bun run dev
```

The implementation is evolving alongside the challenge, so supported commands and language features may change as new stages are completed.

## Project structure

```text
.
├── app/
│   └── main.ts        # Interpreter entry point
├── your_program.sh    # CodeCrafters execution script
├── package.json
├── tsconfig.json
└── codecrafters.yml
```

## Progress and testing

Submit the current implementation to CodeCrafters with:

```bash
codecrafters submit
```

Each stage adds another piece of the interpreter. This README will evolve with the implementation, including the supported language features and examples.

## Acknowledgements

- Aditya Sutar for inspiring me to explore interpreter development.
- [Robert Nystrom](https://craftinginterpreters.com/) for *Crafting Interpreters*.
- [CodeCrafters](https://codecrafters.io/) for the hands-on challenge.
