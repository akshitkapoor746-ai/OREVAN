const header = document.querySelector(".header");
const footer = document.getElementById("footer");

let lastScroll = 0;
let ticking = false;

window.addEventListener("scroll", () => {

    const currentScroll =
    window.pageYOffset || document.documentElement.scrollTop;

    // HEADER ANIMATION
    if (!ticking) {

        window.requestAnimationFrame(() => {

            // SCROLL DOWN
            if (currentScroll > lastScroll && currentScroll > 120) {

                header.classList.add("hide");

            }

            // SCROLL UP
            else {

                header.classList.remove("hide");

            }

            lastScroll = currentScroll <= 0 ? 0 : currentScroll;

            ticking = false;

        });

        ticking = true;
    }

    // FOOTER REVEAL
    const footerTop = footer.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 100;

    if (footerTop < screenPosition) {

        footer.classList.add("show");

    }

});