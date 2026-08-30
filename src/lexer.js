function lexer(source) {
  const tokens = [];
  let i = 0;

  while (i < source.length) {
    const char = source[i];

    // Whitespace
    if (/\s/.test(char)) {
      i++;
      continue;
    }

    // Number
    if (/[0-9]/.test(char)) {
      let number = "";

      while (i < source.length && /[0-9]/.test(source[i])) {
        number += source[i];
        i++;
      }

      tokens.push({
        type: "NUMBER",
        value: Number(number),
      });

      continue;
    }

    // String
    if (char === '"') {
      i++;

      let value = "";

      while (i < source.length && source[i] !== '"') {
        value += source[i];
        i++;
      }

      if (source[i] !== '"') {
        throw new Error("Unterminated string");
      }

      i++;

      tokens.push({
        type: "STRING",
        value,
      });

      continue;
    }

    // Identifier / keyword
    if (/[a-zA-Z_]/.test(char)) {
      let word = "";

      while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) {
        word += source[i];
        i++;
      }

      const keywords = {
        let: "LET",
        say: "SAY",
        if: "IF",
        else: "ELSE",
      };

      tokens.push({
        type: keywords[word] || "IDENTIFIER",
        value: word,
      });

      continue;
    }

    // Two-character operators
    const twoCharacters = source.slice(i, i + 2);

    if (twoCharacters === ">=") {
      tokens.push({
        type: "GREATER_EQUAL",
        value: ">=",
      });

      i += 2;
      continue;
    }

    if (twoCharacters === "<=") {
      tokens.push({
        type: "LESS_EQUAL",
        value: "<=",
      });

      i += 2;
      continue;
    }

    if (twoCharacters === "==") {
      tokens.push({
        type: "EQUAL_EQUAL",
        value: "==",
      });

      i += 2;
      continue;
    }

    if (twoCharacters === "!=") {
      tokens.push({
        type: "NOT_EQUAL",
        value: "!=",
      });

      i += 2;
      continue;
    }

    // Single-character operators
    const operators = {
      "+": "PLUS",
      "-": "MINUS",
      "*": "MULTIPLY",
      "/": "DIVIDE",
      ">": "GREATER",
      "<": "LESS",
      "=": "EQUALS",
    };

    if (operators[char]) {
      tokens.push({
        type: operators[char],
        value: char,
      });

      i++;
      continue;
    }

    // Braces
    if (char === "{") {
      tokens.push({
        type: "LEFT_BRACE",
        value: "{",
      });

      i++;
      continue;
    }

    if (char === "}") {
      tokens.push({
        type: "RIGHT_BRACE",
        value: "}",
      });

      i++;
      continue;
    }

    throw new Error(`Unexpected character '${char}' at position ${i}`);
  }

  return tokens;
}

module.exports = lexer;
