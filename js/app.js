const container = document.querySelector(".progress-container");

const progress = new Progress({
  container: container,
  value: 0,
  isAnimated: false,
  isHidden: false,
  size: 150,
  width: 13,
});

const valueInput = document.querySelector(".control__input");
const animateToggle = document.querySelector(".toggle__input--animate");
const hideToggle = document.querySelector(".toggle__input--hide");

valueInput.addEventListener("input", function () {
  progress.setValue(this.value);
});

valueInput.addEventListener("blur", function () {
  progress.setValue(this.value);
  this.value = progress.getValue();
});

valueInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    this.blur();
  }
});

animateToggle.addEventListener("change", function () {
  progress.setAnimated(this.checked);
});

hideToggle.addEventListener("change", function () {
  progress.setHidden(this.checked);
});
