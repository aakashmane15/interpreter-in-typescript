import { Token, TokenType } from "./token";

export class Scanner {
  private readonly source: string;
  private readonly tokens: Token[] = [];
  private current: number = 0;
  private line: number = 1;

  constructor(source: string) {
    this.source = source;
  }

  scanTokens(): Token[] {
    while (this.current < this.source.length) {
      this.scanToken();
    }

    this.tokens.push(new Token(TokenType.EOF, "", null, this.line));
    return this.tokens;
  }

  private scanToken(): void {
    const char = this.advance();

    switch (char) {
      case "(":
        this.addToken(TokenType.LEFT_PAREN, "(");
        break;
      case ")":
        this.addToken(TokenType.RIGHT_PAREN, ")");
        break;
      case "{":
        this.addToken(TokenType.LEFT_BRACE, "{");
        break;
      case "}":
        this.addToken(TokenType.RIGHT_BRACE, "}");
        break;
      default:
        // Unkown characters are ignored for now
        break;
    }
  }

  private advance(): string {
    const char = this.source[this.current];
    this.current++;
    return char;
  }

  private addToken(type: TokenType, lexeme: string): void {
    this.tokens.push(new Token(type, lexeme, null, this.line));
  }
}
