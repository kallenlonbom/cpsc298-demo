// Every "Try for free" button (class "try") shows the signup confirmation.
document.querySelectorAll(".try").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".thanks").forEach(function (msg) { msg.hidden = false; });
  });
});
