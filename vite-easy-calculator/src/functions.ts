import type { Operator } from "./types.ts";

// 計算を行う関数
export function calculate(firstNumber: number, secondNumber: number, operator: Operator): number | null {
  let result: number | null = null;

  //switch を使う場合
  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "-":
      result = firstNumber - secondNumber;
      break;
    case "*":
      result = firstNumber * secondNumber;
      break;
    case "/":
      result = firstNumber / secondNumber;
      break;
    default:
      console.error("無効な演算子: ", operator)
      break;
  }


  // if-else を使う場合
  // if (operator === "+") {
  //   result = firstNumber + secondNumber;
  // } else if (operator === "-") {
  //   result = firstNumber - secondNumber;
  // } else if (operator === "*") {
  //   result = firstNumber * secondNumber;
  // } else {
  //   result = firstNumber / secondNumber
  // }

  return result;
}

// 入力を数値に変換する関数
export function toNumber(input: string): number {
  const halfWidthInput = toHalfWidthAlnum(input);
  const inputNumber = Number(halfWidthInput);

  // バリデーション (検証)
  // Not a Number
  if (Number.isNaN(inputNumber)) {
    alert("数値を入力してください");
  }

  return inputNumber;
}

// 全角文字を半角文字に変換する関数
function toHalfWidthAlnum(str: string) {
  return str.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xFEE0)
  );
}

