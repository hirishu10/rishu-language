function compile(ast) {
  return ast.body.map(compileStatement).join("\n");
}

function compileStatement(node) {
  switch (node.type) {
    case "VariableDeclaration":
      return `let ${node.name} = ${compileExpression(node.value)};`;

    case "SayStatement":
      return `console.log(${compileExpression(node.expression)});`;

    case "IfStatement":
      return compileIfStatement(node);

    default:
      throw new Error(`Unknown AST node: ${node.type}`);
  }
}

function compileIfStatement(node) {
  const condition = compileExpression(node.condition);

  const consequent = node.consequent.map(compileStatement).join("\n");

  let result = `if (${condition}) {\n`;
  result += indent(consequent);
  result += "\n}";

  if (node.alternate) {
    const alternate = node.alternate.map(compileStatement).join("\n");

    result += " else {\n";
    result += indent(alternate);
    result += "\n}";
  }

  return result;
}

function indent(code) {
  return code
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");
}

function compileExpression(node) {
  switch (node.type) {
    case "NumberLiteral":
      return String(node.value);

    case "StringLiteral":
      return JSON.stringify(node.value);

    case "Identifier":
      return node.name;

    case "BinaryExpression":
      return `(${compileExpression(node.left)} ${node.operator} ${compileExpression(node.right)})`;

    default:
      throw new Error(`Unknown expression: ${node.type}`);
  }
}

module.exports = compile;
