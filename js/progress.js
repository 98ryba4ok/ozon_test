class Progress {
  constructor(data = {}) {
    if (!data.container || !(data.container instanceof HTMLElement)) {
      throw new Error(
        "Progress: container не может быть пустым и должен быть HTMLElement",
      );
    }
    if (data.size === undefined || isNaN(data.size) || data.size <= 0) {
      throw new Error("Progress: size может быть только положительным числом");
    }
    if (data.width === undefined || isNaN(data.width) || data.width <= 0) {
      throw new Error("Progress: width может быть только положительным числом");
    }
    this.container = data.container;
    this.value = this.validateValue(data.value ?? 0);
    this.isAnimated = this.validateBoolean(data.isAnimated ?? false);
    this.isHidden = this.validateBoolean(data.isHidden ?? false);
    this.size = data.size;
    this.width = data.width;
    this.init();
  }

  setValue(value) {
    this.value = this.validateValue(value);
    this.updateProgress();
  }

  setAnimated(isAnimated) {
    this.isAnimated = this.validateBoolean(isAnimated);
    this.updateAnimation();
  }

  setHidden(isHidden) {
    this.isHidden = this.validateBoolean(isHidden);
    this.updateVisibility();
  }

  getValue() {
    return this.value;
  }

  getAnimated() {
    return this.isAnimated;
  }

  getHidden() {
    return this.isHidden;
  }

  getState() {
    return {
      value: this.value,
      isAnimated: this.isAnimated,
      isHidden: this.isHidden,
    };
  }

  destroy() {
    this.element.remove();
    this.element = null;
    this.progressArc = null;
    this.container = null;
  }

  validateBoolean(value) {
    if (value === true) {
      return true;
    }
    if (value === false) {
      return false;
    }
    throw new Error("Progress: ожидается true или false");
  }

  validateValue(value) {
    let num = parseFloat(value);
    if (isNaN(num)) {
      return 0;
    }
    return Math.min(100, Math.max(0, num));
  }

  createSvg() {
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(SVG_NAMESPACE, "svg");
    svg.classList.add("progress__svg");
    svg.setAttribute("viewBox", `0 0 ${this.size} ${this.size}`);
    svg.setAttribute("width", this.size);
    svg.setAttribute("height", this.size);
    svg.setAttribute("aria-hidden", "true");

    const track = document.createElementNS(SVG_NAMESPACE, "circle");
    track.classList.add("progress__track");
    track.setAttribute("cx", this.center);
    track.setAttribute("cy", this.center);
    track.setAttribute("r", this.radius);
    track.setAttribute("fill", "none");
    track.setAttribute("stroke-width", this.width);

    this.progressArc = document.createElementNS(SVG_NAMESPACE, "circle");
    this.progressArc.classList.add("progress__arc");
    this.progressArc.setAttribute("cx", this.center);
    this.progressArc.setAttribute("cy", this.center);
    this.progressArc.setAttribute("r", this.radius);
    this.progressArc.setAttribute("fill", "none");
    this.progressArc.setAttribute("stroke-width", this.width);
    this.progressArc.setAttribute("transform", `rotate(-90 ${this.center} ${this.center})`);
    this.progressArc.style.strokeDasharray = this.circleLength;

    svg.appendChild(track);
    svg.appendChild(this.progressArc);

    return svg;
  }

  render() {
    this.radius = (this.size - this.width) / 2;
    this.center = this.size / 2;
    this.circleLength = 2 * Math.PI * this.radius;

    this.element = document.createElement("div");
    this.element.classList.add("progress");
    this.element.setAttribute("role", "progressbar");
    this.element.setAttribute("aria-valuemin", "0");
    this.element.setAttribute("aria-valuemax", "100");
    this.element.setAttribute("aria-valuenow", this.value);

    const svg = this.createSvg();
    this.element.appendChild(svg);
    this.container.appendChild(this.element);
  }

  init() {
    this.render();
    this.updateProgress();
    this.updateAnimation();
    this.updateVisibility();
  }

  updateProgress() {
    const offset = this.circleLength - (this.value / 100) * this.circleLength;
    this.progressArc.style.strokeDashoffset = offset;
    this.element.setAttribute("aria-valuenow", this.value);
  }

  updateAnimation() {
    if (this.isAnimated) {
      this.element.classList.add("progress--animated");
    } else {
      this.element.classList.remove("progress--animated");
    }
  }

  updateVisibility() {
    if (this.isHidden) {
      this.element.classList.add("progress--hidden");
      this.element.setAttribute("aria-hidden", "true");
    } else {
      this.element.classList.remove("progress--hidden");
      this.element.removeAttribute("aria-hidden");
    }
  }
}
