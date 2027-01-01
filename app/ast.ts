export interface Literal {
  kind: "literal";
  value: string | number | boolean | null;
}

export type Expr = Literal;

function formatValue(value: string | number | boolean | null): string {
  if (value === null) {
    return "nil";
  }

  if (typeof value === "number") {
    return Number.isInteger(value) ? value.toFixed(1) : String(value);
  }

  return String(value);
}

export function printAst(expr: Expr): string {
  switch (expr.kind) {
    case "literal":
      return formatValue(expr.value);
  }
}
