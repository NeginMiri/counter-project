const content = document.getElementById("content");
const pos = document.getElementById("butn1");
const reset = document.getElementById("butn2");
const neg = document.getElementById("butn3");
let sum = 0;
console.log("add");
console.log("butn1");
console.log("butn2");
console.log("butn3");
pos.addEventListener("click", () => {
sum=sum - 1;
content.textContent=sum;
if (sum<0 ){
    content.style.color="red";
}
})
reset.addEventListener("click", () => {
  sum = 0;
  content.textContent = sum;
    if (sum == 0) {
      content.style.color = "black";
    }
});
neg.addEventListener("click", () => {
  sum = sum + 1;
  content.textContent = sum;
  if (sum>0 ){
    content.style.color="green";
}
});
