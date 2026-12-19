class PikkiSiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;

    const title = document.createElement("a");
    title.className = "pikki-title";
    title.href = "/";
    title.textContent = "ぴっきぃ.com";
    this.append(title);
  }
}

customElements.define("pikki-site-header", PikkiSiteHeader);
