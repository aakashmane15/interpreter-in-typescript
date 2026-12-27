export enum TokenType {
  COMMA,
  DOT,
  MINUS,
  PLUS,
  SEMICOLON,
  SLASH,
  STAR,
  LEFT_PAREN,
  RIGHT_PAREN,
  LEFT_BRACE,
  RIGHT_BRACE,
  EQUAL,
  EQUAL_EQUAL,
  BANG,
  BANG_EQUAL,
  LESS,
  LESS_EQUAL,
  GREATER,
  GREATER_EQUAL,
  STRING,
  NUMBER,
  EOF,
}

export class Token {
  type: TokenType;
  lexeme: string;
  literal: string | number | boolean | null;
  line: number;

  constructor(
    type: TokenType,
    lexeme: string,
    literal: string | number | boolean | null,
    line: number,
  ) {
    this.type = type;
    this.lexeme = lexeme;
    this.literal = literal;
    this.line = line;
  }
}
