import { KEYWORDS, Token, TokenType } from "./token";

export class Scanner {
  private readonly source: string;
  private readonly tokens: Token[] = [];
  private start: number = 0;
  private current: number = 0;
  private line: number = 1;
  private hadError: boolean = false;

  constructor(source: string) {
    this.source = source;
  }

  scanTokens(): Token[] {
    while (!this.isAtEnd()) {
      this.start = this.current;
      this.scanToken();
    }

    this.tokens.push(new Token(TokenType.EOF, "", null, this.line));
    return this.tokens;
  }

  hasError(): boolean {
    return this.hadError;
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
      case ",":
        this.addToken(TokenType.COMMA, ",");
        break;
      case ".":
        this.addToken(TokenType.DOT, ".");
        break;
      case "-":
        this.addToken(TokenType.MINUS, "-");
        break;
      case "+":
        this.addToken(TokenType.PLUS, "+");
        break;
      case ";":
        this.addToken(TokenType.SEMICOLON, ";");
        break;
      case "/":
        if (this.match("/")) {
          while (this.peek() !== "\n" && !this.isAtEnd()) {
            this.advance();
          }
        } else {
          this.addToken(TokenType.SLASH, "/");
        }
        break;
      case "*":
        this.addToken(TokenType.STAR, "*");
        break;
      case "=":
        if (this.match("=")) {
          this.addToken(TokenType.EQUAL_EQUAL, "==");
        } else {
          this.addToken(TokenType.EQUAL, "=");
        }
        break;
      case "!":
        if (this.match("=")) {
          this.addToken(TokenType.BANG_EQUAL, "!=");
        } else {
          this.addToken(TokenType.BANG, "!");
        }
        break;
      case "<":
        if (this.match("=")) {
          this.addToken(TokenType.LESS_EQUAL, "<=");
        } else {
          this.addToken(TokenType.LESS, "<");
        }
        break;
      case ">":
        if (this.match("=")) {
          this.addToken(TokenType.GREATER_EQUAL, ">=");
        } else {
          this.addToken(TokenType.GREATER, ">");
        }
        break;
      case '"':
        this.string();
        break;
      case " ":
      case "\r":
      case "\t":
        // Ignore the whitespace between tokens
        break;
      case "\n":
        this.line++;
        break;
      default:
        if (this.isDigit(char)) {
          this.number();
        } else if (this.isAlpha(char)) {
          this.identifier();
        } else {
          this.error(this.line, `Unexpected character: ${char}`);
        }
        break;
    }
  }

  private string(): void {
    const startLine = this.line;

    // Reading until the closing quote, allowing new lines inside the string
    while (this.peek() !== '"' && !this.isAtEnd()) {
      if (this.peek() === "\n") {
        this.line++;
      }
      this.advance();
    }

    if (this.isAtEnd()) {
      this.error(startLine, "Unterminated string.");
      return;
    }

    // Consume the closing quote
    this.advance();

    // Lexeme keeps the quotes
    const lexeme = this.source.substring(this.start, this.current);
    // Literals only store the value
    const value = this.source.substring(this.start + 1, this.current - 1);
    this.addToken(TokenType.STRING, lexeme, value);
  }

  private number(): void {
    while (this.isDigit(this.peek())) {
      this.advance();
    }
    //Decimal part
    if (this.peek() === "." && this.isDigit(this.peekNext())) {
      this.advance();
    }

    while (this.isDigit(this.peek())) {
      this.advance();
    }

    const lexeme = this.source.substring(this.start, this.current);
    this.addToken(TokenType.NUMBER, lexeme, Number(lexeme));
  }

  private identifier(): void {
    while (this.isAlphaNumeric(this.peek())) {
      this.advance();
    }

    const text = this.source.substring(this.start, this.current);

    // Reserved words get an independent token type, everything else is an identifier
    const type = KEYWORDS.get(text) ?? TokenType.IDENTIFIER;
    this.addToken(type, text);
  }

  private advance(): string {
    const char = this.source[this.current];
    this.current++;
    return char;
  }

  private peek(): string {
    if (this.isAtEnd()) {
      return "";
    }

    return this.source[this.current];
  }

  private peekNext(): string {
    if (this.current + 1 >= this.source.length) {
      return "";
    }

    return this.source[this.current + 1];
  }

  private match(expected: string): boolean {
    if (this.isAtEnd()) {
      return false;
    } else if (this.source[this.current] !== expected) {
      return false;
    } else {
      this.current++;
      return true;
    }
  }

  private isDigit(char: string): boolean {
    return char >= "0" && char <= "9";
  }

  private isAlpha(char: string): boolean {
    return (
      (char >= "a" && char <= "z") ||
      (char >= "A" && char <= "Z") ||
      char === "_"
    );
  }

  private isAlphaNumeric(char: string): boolean {
    return this.isAlpha(char) || this.isDigit(char);
  }

  private isAtEnd(): boolean {
    return this.current >= this.source.length;
  }

  private addToken(
    type: TokenType,
    lexeme: string,
    literal: string | number | boolean | null = null,
  ): void {
    this.tokens.push(new Token(type, lexeme, literal, this.line));
  }

  private error(line: number, message: string): void {
    console.error(`[line ${line}] Error: ${message}`);
    this.hadError = true;
  }
}
