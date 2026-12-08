window.addEventListener("load", () => {
    const opening = document.getElementById("paperOpening");

    setTimeout(() => {
        opening.classList.add("open");
    }, 700);

    setTimeout(() => {
        opening.remove();
    }, 2400);
});
