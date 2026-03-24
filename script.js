
window.addEventListener("load", () => {
  const intro = document.getElementById("intro");
  const main = document.getElementById("mainContent");

  if (!intro || !main) return;

  setTimeout(() => {
    intro.classList.add("opacity-0");

    setTimeout(() => {
      intro.style.display = "none";
      main.classList.remove("opacity-0");
    }, 700);
  }, 1000);
});


/* animation */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;

    const section = document.querySelector(targetId);
    if (!section) return;

    e.preventDefault();

    const navHeight = document.querySelector(".nav")?.offsetHeight || 80;
    const y =
      section.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;

    window.scrollTo({
      top: y,
      behavior: "smooth"
    });
    section.classList.remove("animate-center-pop");
    void section.offsetWidth;
    section.classList.add("animate-center-pop");
  });
});


/**mobile menu */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

/** cv  */

window.addEventListener("load", () => {
  const cvBtn = document.querySelector('[download]');
  setTimeout(() => {
    cvBtn.classList.remove("hidden");
  }, 2000); // after intro
});




/* certificate */



const modal = document.getElementById("certModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeModal");
const modalBg = document.getElementById("modalBg");

document.querySelectorAll(".view-cert").forEach(btn => {
  btn.addEventListener("click", () => {
    modalImg.src = btn.dataset.img;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  });
});

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

closeBtn.addEventListener("click", closeModal);
modalBg.addEventListener("click", closeModal);

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

