import type { BoundSocketOptions } from "node:net";
import { Token, TokenType } from "./token";

export class Scanner {
  private readonly source: string;
  private readonly tokens: Token[] = [];
  private current: number = 0;
  private line: number = 1;
  private hadError: boolean = false;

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
      case " ":
      case "\r":
      case "\t":
        // Ignore the whitespace between tokens
        break;
      case "\n":
        this.line++;
        break;
      default:
        this.error(this.line, `Unexpected character: ${char}`);
        break;
    }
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

  private isAtEnd(): boolean {
    return this.current >= this.source.length;
  }

  private addToken(type: TokenType, lexeme: string): void {
    this.tokens.push(new Token(type, lexeme, null, this.line));
  }

  private error(line: number, message: string): void {
    console.error(`[line ${line}] Error: ${message}`);
    this.hadError = true;
  }
}
