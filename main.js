const toast = document.getElementById("toast");

const showToast = () => {
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3600);
};

const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
};

document.querySelectorAll(".card").forEach((card) => {
    const promptEl = card.querySelector("[data-prompt]");
    const button = card.querySelector(".copy-btn");

    button.addEventListener("click", async () => {
        const text = promptEl.textContent.trim();
        try {
            await navigator.clipboard.writeText(text);
        } catch (err) {
            fallbackCopy(text);
        }
        button.textContent = "Tersalin!";
        setTimeout(() => (button.textContent = "Salin Prompt"), 1400);
        showToast();
    });
});

// Atur bagian animasi pakai GSAP

console.log(document.querySelector(".wrap > header > span"));

const typingEl = document.querySelector("h1");
if (typingEl) {
    const fullText = typingEl.textContent.trim();
    let index = 0;
    typingEl.textContent = "";

    const typeEffect = () => {
        if (index <= fullText.length) {
            typingEl.textContent = fullText.substring(0, index);
            index += 1;
            setTimeout(typeEffect, 100);
        }
    };

    typeEffect();
}


gsap.from(".wrap > header > span, .sub", {
    y: -12,
    opacity: 0,
    duration: 1,
    stagger: 0.4,
});

// gsap.from(".sub", {
//     y: -12,
//     opacity: 0,
//     duration: 1,
// })

gsap.from(".card", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out"
});
