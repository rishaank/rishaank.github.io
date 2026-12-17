// Home page: each letter of RISHAAN shows the matching letter of the surname.
// When all letters are found, the surname row plays its reveal animation.
document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".title--interactive");
  const surname = document.querySelector(".title--hidden");
  const hint = document.getElementById("hint");
  if (!title || !surname) return;

  const letters = [...title.children];
  const hidden = [...surname.children];
  const total = Math.min(letters.length, hidden.length);
  const found = new Set();
  let active = null;

  if (hint && window.matchMedia("(hover: none)").matches) {
    hint.textContent = "try: sliding a finger over all of rishaan";
  }

  const setActive = (letter) => {
    if (active === letter) return;
    if (active) active.classList.remove("is-active");
    active = letter;
    if (active) active.classList.add("is-active");
  };

  const reveal = (index) => {
    if (index < 0 || index >= total || found.has(index)) return;
    found.add(index);
    hidden[index].classList.add("is-shown");
    if (found.size === total) {
      if (hint) hint.classList.add("is-done");
      window.setTimeout(() => surname.classList.add("is-complete"), 120);
    }
  };

  // One handler for mouse, pen and touch. elementFromPoint is necessary for
  // touch, because a finger that slides keeps its first letter as the target.
  const onPointer = (event) => {
    const el = document.elementFromPoint(event.clientX, event.clientY);
    const index = letters.indexOf(el);
    if (event.pointerType !== "mouse") setActive(index === -1 ? null : el);
    reveal(index);
  };

  // The surname letters get the same touch highlight, without a reveal.
  const onSurnamePointer = (event) => {
    if (event.pointerType === "mouse") return;
    const el = document.elementFromPoint(event.clientX, event.clientY);
    setActive(hidden.includes(el) ? el : null);
  };

  title.addEventListener("pointerdown", onPointer);
  title.addEventListener("pointermove", onPointer);
  surname.addEventListener("pointerdown", onSurnamePointer);
  surname.addEventListener("pointermove", onSurnamePointer);
  [title, surname].forEach((row) =>
    ["pointerup", "pointercancel", "pointerleave"].forEach((type) =>
      row.addEventListener(type, () => setActive(null)),
    ),
  );

  surname.addEventListener("animationend", (event) => {
    if (event.target === surname) surname.classList.add("is-settled");
  });
});
