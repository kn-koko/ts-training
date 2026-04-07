import { toNumber, calculate } from "./functions.ts";
import type { Operator } from "./types.ts";

// 「計算」ボタンを取得
const button = document.getElementById("calculate");
// 「計算」ボタンがクリックされたとき、onPressCalculateButton 関数を呼び出す
button?.addEventListener("click", onPressCalculateButton);

// ユーザーが入力した値を取得して、計算を行う関数
// 入力した値 : firstInput, secondInput, operator
function onPressCalculateButton() {
  // firstInput, secondInput, operator をHTMLの input 要素から取得する
  const firstInputElement = document.getElementById("firstinput") as HTMLInputElement;
  const secondInputElement = document.getElementById("secondinput") as HTMLInputElement;
  const operatorElement = document.getElementById("operator") as HTMLSelectElement;

  // firstInputElement は入力欄そのものなので、value プロパティでそこに入力された値を取得する
  const firstInput = firstInputElement.value;
  const secondInput = secondInputElement.value;

  // operatorElement はセレクトボックスそのものなので、value プロパティでそこに選択された値を取得する
  const operator = operatorElement.value as Operator;

  // 入力した firstInput, secondInput を数値に変換
  const firstNumber = toNumber(firstInput);
  const secondNumber = toNumber(secondInput);

  // 計算を行う
  const result = calculate(firstNumber, secondNumber, operator);

  // id が result の要素を取得して、計算結果を表示する
  const resultElement = document.getElementById("result");
  resultElement!.textContent = String(result);
}

