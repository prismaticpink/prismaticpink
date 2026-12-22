console.log("description.js loaded");

document.querySelectorAll(".item").forEach(item => {
    const description = item.querySelector(".description");

    if (!description) return;

    item.addEventListener("mouseenter", () => {
        description.style.opacity = "1";
    });

    item.addEventListener("mouseleave", () => {
        description.style.opacity = "0";
    });

    item.addEventListener("mousemove", (e) => {
        description.style.left = `${e.clientX + 12}px`;
        description.style.top = `${e.clientY + 12}px`;
    });
});

document.querySelectorAll(".item").forEach(item => {
    const description = item.querySelector(".description-buttons");

    if (!description) return;

    item.addEventListener("mouseenter", () => {
        description.style.opacity = "1";
    });

    item.addEventListener("mouseleave", () => {
        description.style.opacity = "0";
    });

    item.addEventListener("mousemove", (e) => {
        description.style.left = `${e.clientX + 12}px`;
        description.style.top = `${e.clientY + 12}px`;
    });
});
