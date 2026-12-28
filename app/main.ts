import fs from "fs";
import { Scanner } from "./scanner";
import { TokenType } from "./token";

const args: string[] = process.argv.slice(2); // Skip the first two arguments (node path and script path)

if (args.length < 2) {
  console.error("Usage: ./your_program.sh tokenize <filename>");
  process.exit(1);
}

const command: string = args[0];

if (command !== "tokenize") {
  console.error(`Usage: Unknown command: ${command}`);
  process.exit(1);
}

// You can use print statements as follows for debugging, they'll be visible when running tests.
console.error("Logs from your program will appear here!");

const filename: string = args[1];

// TODO: Uncomment the code below to pass the first stage

const fileContent: string = fs.readFileSync(filename, "utf8");

const scanner = new Scanner(fileContent);
const tokens = scanner.scanTokens();

for (const token of tokens) {
  const literal =
    typeof token.literal === "number" && Number.isInteger(token.literal)
      ? token.literal.toFixed(1)
      : String(token.literal);

  console.log(`${TokenType[token.type]} ${token.lexeme} ${token.literal}`);
}

if (scanner.hasError()) {
  process.exit(65);
}
