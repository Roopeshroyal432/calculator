
import React, { useState, useEffect, useCallback } from 'react';
import Display from './Display';
import CalcButton from './CalcButton';
import { CalculatorState, Operation, ButtonType } from '../types';

const INITIAL_STATE: CalculatorState = {
  displayValue: '0',
  previousValue: null,
  operation: null,
  waitingForOperand: false,
};

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>(INITIAL_STATE);
  const [history, setHistory] = useState<string>('');

  const calculate = (a: number, b: number, op: Operation): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const handleDigit = useCallback((digit: string) => {
    setState(prev => {
      if (prev.waitingForOperand) {
        return {
          ...prev,
          displayValue: digit,
          waitingForOperand: false
        };
      }
      return {
        ...prev,
        displayValue: prev.displayValue === '0' ? digit : prev.displayValue + digit
      };
    });
  }, []);

  const handleDecimal = useCallback(() => {
    setState(prev => {
      if (prev.waitingForOperand) {
        return { ...prev, displayValue: '0.', waitingForOperand: false };
      }
      if (!prev.displayValue.includes('.')) {
        return { ...prev, displayValue: prev.displayValue + '.' };
      }
      return prev;
    });
  }, []);

  const handleClear = useCallback(() => {
    setState(INITIAL_STATE);
    setHistory('');
  }, []);

  const handleDelete = useCallback(() => {
    setState(prev => {
      if (prev.waitingForOperand) return prev;
      const nextValue = prev.displayValue.length > 1 ? prev.displayValue.slice(0, -1) : '0';
      return { ...prev, displayValue: nextValue };
    });
  }, []);

  const handleOperator = useCallback((nextOp: Operation) => {
    setState(prev => {
      const inputValue = parseFloat(prev.displayValue);

      if (prev.previousValue === null) {
        setHistory(`${prev.displayValue} ${nextOp}`);
        return {
          ...prev,
          previousValue: prev.displayValue,
          operation: nextOp,
          waitingForOperand: true
        };
      }

      if (prev.operation) {
        const result = calculate(parseFloat(prev.previousValue), inputValue, prev.operation);
        const resultStr = String(Number(result.toFixed(8))); // Avoid float precision issues
        
        if (nextOp === null) {
          // This is the '=' case
          setHistory('');
          return {
            displayValue: resultStr,
            previousValue: null,
            operation: null,
            waitingForOperand: true
          };
        }

        setHistory(`${resultStr} ${nextOp}`);
        return {
          displayValue: resultStr,
          previousValue: resultStr,
          operation: nextOp,
          waitingForOperand: true
        };
      }

      return prev;
    });
  }, []);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') handleDigit(e.key);
      if (e.key === '.') handleDecimal();
      if (e.key === 'Backspace') handleDelete();
      if (e.key === 'Escape') handleClear();
      if (e.key === 'Enter' || e.key === '=') handleOperator(null);
      if (e.key === '+') handleOperator('+');
      if (e.key === '-') handleOperator('-');
      if (e.key === '*') handleOperator('*');
      if (e.key === '/') handleOperator('/');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDigit, handleDecimal, handleDelete, handleClear, handleOperator]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 p-6 space-y-6">
      <Display value={state.displayValue} history={history} />
      
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <CalcButton label="C" type={ButtonType.ACTION} onClick={handleClear} className="text-rose-500 dark:text-rose-400" />
        <CalcButton label="DEL" type={ButtonType.ACTION} onClick={handleDelete} className="text-amber-500 dark:text-amber-400" />
        <CalcButton label="%" type={ButtonType.OPERATOR} onClick={() => setState(prev => ({ ...prev, displayValue: String(parseFloat(prev.displayValue) / 100) }))} />
        <CalcButton label="÷" type={ButtonType.OPERATOR} onClick={() => handleOperator('/')} />

        {/* Row 2 */}
        <CalcButton label="7" type={ButtonType.NUMBER} onClick={() => handleDigit('7')} />
        <CalcButton label="8" type={ButtonType.NUMBER} onClick={() => handleDigit('8')} />
        <CalcButton label="9" type={ButtonType.NUMBER} onClick={() => handleDigit('9')} />
        <CalcButton label="×" type={ButtonType.OPERATOR} onClick={() => handleOperator('*')} />

        {/* Row 3 */}
        <CalcButton label="4" type={ButtonType.NUMBER} onClick={() => handleDigit('4')} />
        <CalcButton label="5" type={ButtonType.NUMBER} onClick={() => handleDigit('5')} />
        <CalcButton label="6" type={ButtonType.NUMBER} onClick={() => handleDigit('6')} />
        <CalcButton label="-" type={ButtonType.OPERATOR} onClick={() => handleOperator('-')} />

        {/* Row 4 */}
        <CalcButton label="1" type={ButtonType.NUMBER} onClick={() => handleDigit('1')} />
        <CalcButton label="2" type={ButtonType.NUMBER} onClick={() => handleDigit('2')} />
        <CalcButton label="3" type={ButtonType.NUMBER} onClick={() => handleDigit('3')} />
        <CalcButton label="+" type={ButtonType.OPERATOR} onClick={() => handleOperator('+')} />

        {/* Row 5 */}
        <CalcButton label="0" type={ButtonType.NUMBER} onClick={() => handleDigit('0')} className="col-span-2" />
        <CalcButton label="." type={ButtonType.NUMBER} onClick={handleDecimal} />
        <CalcButton label="=" type={ButtonType.EQUALS} onClick={() => handleOperator(null)} />
      </div>
    </div>
  );
};

export default Calculator;
