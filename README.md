# Rishu Programming Language

Rishu is a small programming language that compiles to JavaScript.

## Requirements

- Node.js 18+ recommended

## Project structure

```text
rishu/
├── package.json
├── README.md
├── src/
│   ├── lexer.js
│   ├── parser.js
│   ├── compiler.js
│   └── index.js
├── examples/
│   └── index.rc
└── output/
```

## Run

From the project root:

```bash
node src/index.js examples/index.rc
```

Or:

```bash
npm run start
```

The compiler will:

1. Read the `.rc` Rishu file
2. Tokenize it with the lexer
3. Parse the tokens into an AST
4. Compile the AST to JavaScript
5. Write the generated JavaScript into `output/`
6. Execute the generated JavaScript

## Current Rishu syntax

```text
say "Hello"

let x = 10
let y = 20

say x + y
```

## Current features

- `.rc` source files
- `let` variables
- `say` output
- numbers
- strings
- identifiers
- `+`, `-`, `*`, `/`
- basic AST
- JavaScript compilation

This is intentionally a small v0.1 compiler. We will expand the language incrementally.
