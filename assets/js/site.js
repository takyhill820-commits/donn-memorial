(function () {
  const root = document.querySelector("[data-gallery]");
  if (!root) return;
  const items = [...root.querySelectorAll("[data-full]")].map((el, i) => {
    el.addEventListener("click", (e) => { e.preventDefault(); open(i); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
    return {
      el,
      full: el.getAttribute("data-full"),
      cap: el.getAttribute("data-cap") || ""
    };
  });
  if (!items.length) return;

  const lb = document.createElement("div");
  lb.className = "lb";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<button class="lb-close" type="button" aria-label="關閉">關閉</button>' +
    '<button class="lb-prev" type="button" aria-label="上一張">‹</button>' +
    '<div class="lb-stage"><img alt=""></div>' +
    '<button class="lb-next" type="button" aria-label="下一張">›</button>' +
    '<div class="lb-cap"></div>';
  document.body.appendChild(lb);
  const img = lb.querySelector("img");
  const cap = lb.querySelector(".lb-cap");
  let idx = 0;

  function show(i) {
    idx = (i + items.length) % items.length;
    img.src = items[idx].full;
    img.alt = items[idx].cap.slice(0, 80);
    cap.textContent = items[idx].cap;
  }
  function open(i) {
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
    img.removeAttribute("src");
  }
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-filter");
      filters.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      root.querySelectorAll(".card").forEach((card) => {
        const tags = (card.getAttribute("data-tags") || "").split(/\s+/);
        const on = key === "all" || tags.includes(key);
        card.hidden = !on;
      });
    });
  });
})();
