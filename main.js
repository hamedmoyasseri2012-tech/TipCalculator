const input1 = document.getElementById("num1");
const input2 = document.getElementById("num2");
const button = document.getElementById("btn");
const total = document.getElementById("total");

btn.addEventListener("click", () => {
  const input1Value = Number(input1.value);
  const input2Value = Number(input2.value);
  console.log(input1Value);
  console.log(input2Value);
  total.textContent = input1Value + input2Value;
});
