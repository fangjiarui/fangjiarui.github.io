// Keep the complete address out of static HTML and the DOM until requested.
const mailbox = document.getElementById("mailbox");
const toggle = document.querySelector("#contact button");
const mask = mailbox.textContent;

function setEmailVisible(visible) {
  if (visible) {
    const link = document.createElement("a");
    link.textContent = atob("ZmFuZ2ppYXJ1aTEyM0BnbWFpbC5jb20=");
    link.href = "mailto:" + link.textContent;
    mailbox.replaceChildren(link);
  } else {
    mailbox.textContent = mask;
  }
  toggle.textContent = visible ? toggle.dataset.hide : toggle.dataset.show;
  toggle.setAttribute("aria-expanded", String(visible));
}

setEmailVisible(false);
toggle.hidden = false;
toggle.addEventListener("click", () => setEmailVisible(toggle.getAttribute("aria-expanded") !== "true"));
window.addEventListener("pagehide", () => setEmailVisible(false));
