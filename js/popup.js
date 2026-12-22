document.querySelectorAll(".item").forEach(item => {
  const trigger = item.querySelector(".open-popup");
  const popup = item.querySelector(".popup");
  const close = item.querySelector(".close");

  if (!trigger || !popup || !close) return;

  trigger.addEventListener("click", () => {
    popup.style.display = "flex";
  });

  close.addEventListener("click", () => {
    popup.style.display = "none";
  });

  popup.addEventListener("click", e => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
});
