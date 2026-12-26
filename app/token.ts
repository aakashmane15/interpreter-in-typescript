export enum TokenType {
  LEFT_PAREN,
  RIGHT_PAREN,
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
