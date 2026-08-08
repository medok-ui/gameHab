export class HeaderScroll {
  constructor() {
    const header = document.getElementById("header");

    if (!header) return;

    window.addEventListener("scroll", () => this.handleScroll(header));
  }

  handleScroll(header) {
    window.scrollY > 300
      ? header.classList.add("scrolled")
      : header.classList.remove("scrolled");
  }
}
