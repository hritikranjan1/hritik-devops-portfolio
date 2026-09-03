/* ==========================================
   DOM HELPER
========================================== */

const $ = (selector, all = false) => {
  return all
    ? [...document.querySelectorAll(selector)]
    : document.querySelector(selector);
};


/* ==========================================
   MAIN ELEMENTS
========================================== */

const nav = $(".nav");
const topBtn = $(".back-top");
const glow = $(".cursor-glow");
const menuBtn = $(".menu-btn");
const navLinks = $(".nav-links");


/* ==========================================
   NAVBAR + BACK TO TOP
========================================== */

window.addEventListener("scroll", () => {

  if (nav) {
    nav.classList.toggle(
      "scrolled",
      window.scrollY > 30
    );
  }

  if (topBtn) {
    topBtn.classList.toggle(
      "show",
      window.scrollY > 600
    );
  }
});


/* ==========================================
   CURSOR GLOW
========================================== */

window.addEventListener("mousemove", (event) => {

  if (!glow) return;

  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});


/* ==========================================
   BACK TO TOP
========================================== */

if (topBtn) {

  topBtn.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


/* ==========================================
   MOBILE MENU
========================================== */

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-open");

  });


  navLinks.addEventListener("click", (event) => {

    if (event.target.closest("a")) {

      navLinks.classList.remove("mobile-open");

    }

  });

}


/* ==========================================
   CLOSE MOBILE MENU ON RESIZE
========================================== */

window.addEventListener("resize", () => {

  if (
    window.innerWidth > 950 &&
    navLinks
  ) {

    navLinks.classList.remove("mobile-open");

  }

});


/* ==========================================
   REVEAL ANIMATIONS
========================================== */

const revealElements = $(".reveal", true);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observerInstance.unobserve(
            entry.target
          );

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealElements.forEach((element) => {

    observer.observe(element);

  });

} else {

  revealElements.forEach((element) => {

    element.classList.add("visible");

  });

}


/* ==========================================
   PROJECT FILTERING
========================================== */

const filters = $(".filter", true);
const cards = $(".project-card", true);


filters.forEach((button) => {

  button.addEventListener("click", () => {

    /* Active button */

    filters.forEach((item) => {

      item.classList.remove("active");

    });

    button.classList.add("active");


    /* Current filter */

    const filter = button.dataset.filter;


    /* Filter cards */

    cards.forEach((card) => {

      const categories = (
        card.dataset.category || ""
      )
        .trim()
        .split(/\s+/)
        .filter(Boolean);


      const shouldShow =
        filter === "all" ||
        categories.includes(filter);


      card.classList.toggle(
        "hidden",
        !shouldShow
      );


      /* Re-trigger reveal animation */

      if (shouldShow) {

        requestAnimationFrame(() => {

          card.classList.add("visible");

        });

      }

    });

  });

});


/* ==========================================
   TERMINAL TYPING EFFECT
========================================== */

const typing = $(".typing");

const commands = [
  "docker compose up -d",
  "aws cloudformation deploy",
  "git push origin main",
  "kubectl get pods",
  "docker ps",
  "aws s3 sync . s3://portfolio",
  "git status"
];

let commandIndex = 0;
let charIndex = 0;
let deleting = false;


function typeCommand() {

  if (!typing) return;


  const currentCommand =
    commands[commandIndex];


  /* Typing */

  if (!deleting) {

    charIndex++;

    typing.textContent =
      currentCommand.slice(
        0,
        charIndex
      );


    /* Finished typing */

    if (
      charIndex ===
      currentCommand.length
    ) {

      deleting = true;

      setTimeout(
        typeCommand,
        1500
      );

      return;

    }

  }

  /* Deleting */

  else {

    charIndex--;

    typing.textContent =
      currentCommand.slice(
        0,
        charIndex
      );


    /* Finished deleting */

    if (charIndex === 0) {

      deleting = false;

      commandIndex =
        (commandIndex + 1) %
        commands.length;

    }

  }


  setTimeout(
    typeCommand,
    deleting ? 42 : 75
  );

}


/* Start typing */

typeCommand();


/* ==========================================
   CURRENT YEAR
========================================== */

const yearElements = $(".year", true);

yearElements.forEach((element) => {

  element.textContent =
    new Date().getFullYear();

});


/* ==========================================
   SMOOTH ANCHOR SCROLLING
========================================== */

document
  .querySelectorAll('a[href^="#"]')
  .forEach((anchor) => {

    anchor.addEventListener(
      "click",
      (event) => {

        const targetId =
          anchor.getAttribute("href");

        if (
          !targetId ||
          targetId === "#"
        ) {
          return;
        }


        const target =
          document.querySelector(
            targetId
          );


        if (target) {

          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        }

      }
    );

  });


/* ==========================================
   PROJECT CARD MICRO INTERACTION
========================================== */

cards.forEach((card) => {

  card.addEventListener(
    "mousemove",
    (event) => {

      if (
        window.innerWidth <= 950
      ) {
        return;
      }


      const rect =
        card.getBoundingClientRect();


      const x =
        event.clientX - rect.left;

      const y =
        event.clientY - rect.top;


      const rotateX =
        ((y / rect.height) - 0.5) * -2;

      const rotateY =
        ((x / rect.width) - 0.5) * 2;


      card.style.transform =
        `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    }
  );


  card.addEventListener(
    "mouseleave",
    () => {

      card.style.transform = "";

    }
  );

});


/* ==========================================
   EXTERNAL LINKS
========================================== */

document
  .querySelectorAll('a[target="_blank"]')
  .forEach((link) => {

    link.addEventListener(
      "click",
      () => {

        /* Keeps external links safe */

        link.setAttribute(
          "rel",
          "noopener noreferrer"
        );

      }
    );

  });


/* ==========================================
   ESCAPE KEY - CLOSE MOBILE MENU
========================================== */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape" &&
      navLinks
    ) {

      navLinks.classList.remove(
        "mobile-open"
      );

    }

  }
);


/* ==========================================
   PAGE LOAD
========================================== */

window.addEventListener(
  "load",
  () => {

    document.body.classList.add(
      "page-loaded"
    );

  }
);