const fs = require("fs");
const path = require("path");

const lexer = require("../../src/lexer");
const Parser = require("../../src/parser");
const compile = require("../../src/compiler");

const filename = process.argv[2];

if (!filename) {
  console.error("Usage: node src/index.js <file.rc>");
  process.exit(1);
}

if (!filename.endsWith(".rc")) {
  console.error("Rishu files must use the .rc extension.");
  process.exit(1);
}

if (!fs.existsSync(filename)) {
  console.error(`File not found: ${filename}`);
  process.exit(1);
}

try {
  const source = fs.readFileSync(filename, "utf8");

  console.log("=== Rishu Compiler ===");
  console.log(`Source: ${filename}`);

  const tokens = lexer(source);

  console.log("\nTokens:");
  console.log(tokens);

  const parser = new Parser(tokens);
  const ast = parser.parse();

  console.log("\nAST:");
  console.dir(ast, { depth: null });

  const javascript = compile(ast);

  const outputDir = path.join(process.cwd(), "output");
  fs.mkdirSync(outputDir, { recursive: true });

  const outputFile = path.join(
    outputDir,
    `${path.basename(filename, ".rc")}.js`,
  );

  fs.writeFileSync(outputFile, javascript);

  console.log(`\nGenerated JavaScript: ${outputFile}`);
  console.log("\nGenerated code:");
  console.log(javascript);

  console.log("\n=== Program Output ===");
  require(outputFile);
} catch (error) {
  console.error("\nRishu compilation failed:");
  console.error(error.message);
  process.exit(1);
}
