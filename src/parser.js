class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.position = 0;
  }

  current() {
    return this.tokens[this.position];
  }

  eat(type) {
    const token = this.current();

    if (!token || token.type !== type) {
      throw new Error(`Expected ${type}, got ${token ? token.type : "EOF"}`);
    }

    this.position++;

    return token;
  }

  parse() {
    const body = [];

    while (this.current()) {
      body.push(this.parseStatement());
    }

    return {
      type: "Program",
      body,
    };
  }

  parseStatement() {
    const token = this.current();

    if (token.type === "LET") {
      return this.parseVariableDeclaration();
    }

    if (token.type === "SAY") {
      return this.parseSayStatement();
    }

    if (token.type === "IF") {
      return this.parseIfStatement();
    }

    throw new Error(`Unexpected token: ${token.type}`);
  }

  parseVariableDeclaration() {
    this.eat("LET");

    const name = this.eat("IDENTIFIER");

    this.eat("EQUALS");

    const value = this.parseExpression();

    return {
      type: "VariableDeclaration",
      name: name.value,
      value,
    };
  }

  parseSayStatement() {
    this.eat("SAY");

    return {
      type: "SayStatement",
      expression: this.parseExpression(),
    };
  }

  parseIfStatement() {
    this.eat("IF");

    // if condition
    const condition = this.parseExpression();

    // {
    this.eat("LEFT_BRACE");

    const consequent = [];

    while (this.current() && this.current().type !== "RIGHT_BRACE") {
      consequent.push(this.parseStatement());
    }

    // }
    this.eat("RIGHT_BRACE");

    let alternate = null;

    // else
    if (this.current() && this.current().type === "ELSE") {
      this.eat("ELSE");

      this.eat("LEFT_BRACE");

      alternate = [];

      while (this.current() && this.current().type !== "RIGHT_BRACE") {
        alternate.push(this.parseStatement());
      }

      this.eat("RIGHT_BRACE");
    }

    return {
      type: "IfStatement",
      condition,
      consequent,
      alternate,
    };
  }

  parseExpression() {
    let left = this.parsePrimary();

    while (
      this.current() &&
      [
        "PLUS",
        "MINUS",
        "MULTIPLY",
        "DIVIDE",
        "GREATER",
        "LESS",
        "GREATER_EQUAL",
        "LESS_EQUAL",
        "EQUAL_EQUAL",
        "NOT_EQUAL",
      ].includes(this.current().type)
    ) {
      const operator = this.current();

      this.position++;

      const right = this.parsePrimary();

      left = {
        type: "BinaryExpression",
        operator: operator.value,
        left,
        right,
      };
    }

    return left;
  }

  parsePrimary() {
    const token = this.current();

    if (!token) {
      throw new Error("Expected expression, got EOF");
    }

    if (token.type === "NUMBER") {
      this.position++;

      return {
        type: "NumberLiteral",
        value: token.value,
      };
    }

    if (token.type === "STRING") {
      this.position++;

      return {
        type: "StringLiteral",
        value: token.value,
      };
    }

    if (token.type === "IDENTIFIER") {
      this.position++;

      return {
        type: "Identifier",
        name: token.value,
      };
    }

    throw new Error(`Unexpected expression token: ${token.type}`);
  }
}

module.exports = Parser;
