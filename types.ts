
export type Operation = '+' | '-' | '*' | '/' | null;

export interface CalculatorState {
  displayValue: string;
  previousValue: string | null;
  operation: Operation;
  waitingForOperand: boolean;
}

export enum ButtonType {
  NUMBER = 'NUMBER',
  OPERATOR = 'OPERATOR',
  FUNCTION = 'FUNCTION',
  EQUALS = 'EQUALS',
  ACTION = 'ACTION'
}
