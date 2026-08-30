#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const lexer = require("./lexer");
const Parser = require("./parser");
const compile = require("./compiler");

const args = process.argv.slice(2);

const command = args[0];
const filename = args[1];

function showHelp() {
  console.log(`
Rishu Programming Language

Usage:

  rishu run <file.rc>
  rishu build <file.rc>
  rishu help

Commands:

  run      Compile and execute a Rishu file
  build    Compile a Rishu file to JavaScript
  help     Show this help message
`);
}

function validateFile(filename) {
  if (!filename) {
    console.error("Error: Please provide a .rc file.");
    process.exit(1);
  }

  if (!filename.endsWith(".rc")) {
    console.error("Error: Rishu files must use the .rc extension.");
    process.exit(1);
  }

  if (!fs.existsSync(filename)) {
    console.error(`Error: File not found: ${filename}`);
    process.exit(1);
  }
}

function compileFile(filename) {
  validateFile(filename);

  const source = fs.readFileSync(filename, "utf8");

  const tokens = lexer(source);

  const parser = new Parser(tokens);

  const ast = parser.parse();

  const javascript = compile(ast);

  return {
    source,
    tokens,
    ast,
    javascript,
  };
}

function run(filename) {
  const result = compileFile(filename);

  const outputDir = path.join(process.cwd(), "output");

  fs.mkdirSync(outputDir, {
    recursive: true,
  });

  const outputFile = path.join(
    outputDir,
    `${path.basename(filename, ".rc")}.js`,
  );

  fs.writeFileSync(outputFile, result.javascript);

  console.log(`Running ${filename}...\n`);

  require(path.resolve(outputFile));
}

function build(filename) {
  const result = compileFile(filename);

  const outputDir = path.join(process.cwd(), "output");

  fs.mkdirSync(outputDir, {
    recursive: true,
  });

  const outputFile = path.join(
    outputDir,
    `${path.basename(filename, ".rc")}.js`,
  );

  fs.writeFileSync(outputFile, result.javascript);

  console.log(`Compiled ${filename}`);
  console.log(`Output: ${outputFile}`);
}

switch (command) {
  case "run":
    run(filename);
    break;

  case "build":
    build(filename);
    break;

  case "help":
    showHelp();
    break;

  default:
    showHelp();
}
