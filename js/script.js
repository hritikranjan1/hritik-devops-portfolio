/* ==========================================
   DOM HELPER
========================================== */

const $ = (selector, all = false) => {
  return all
    ? [...document.querySelectorAll(selector)]
    : document.querySelector(selector);
};

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* ==========================================
   MAIN ELEMENTS
========================================== */

const nav = $(".nav");
const topBtn = $(".back-top");
const glow = $(".cursor-glow");
const menuBtn = $(".menu-btn");
const navLinks = $(".nav-links");
const progressBar = $(".scroll-progress");


/* ==========================================
   NAVBAR + BACK TO TOP + SCROLL PROGRESS
========================================== */

function handleScroll() {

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

  if (progressBar) {

    const scrollable =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percent = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = `${percent}%`;
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();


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

function setMenu(open) {

  if (!navLinks) return;

  navLinks.classList.toggle("mobile-open", open);

  if (menuBtn) {
    menuBtn.setAttribute("aria-expanded", String(open));
  }
}

if (menuBtn && navLinks) {

  menuBtn.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("mobile-open"));

  });


  navLinks.addEventListener("click", (event) => {

    if (event.target.closest("a")) {

      setMenu(false);

    }

  });

}


/* Close mobile menu on resize */

window.addEventListener("resize", () => {

  if (window.innerWidth > 950) {

    setMenu(false);

  }

});


/* Close mobile menu with Escape */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    setMenu(false);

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

          observerInstance.unobserve(entry.target);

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
   ACTIVE NAV LINK (scroll spy)
========================================== */

const navAnchors = $(".nav-links a", true);

const spySections = navAnchors
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && spySections.length) {

  const spy = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        navAnchors.forEach((link) => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );

        });

      });

    },
    {
      rootMargin: "-45% 0px -50% 0px"
    }
  );

  spySections.forEach((section) => spy.observe(section));

}


/* ==========================================
   COUNT-UP NUMBERS (hero stats)
========================================== */

const counters = $(".count", true);

function runCounter(element) {

  const target = parseFloat(element.dataset.count);
  const decimals = parseInt(element.dataset.decimals || "0", 10);
  const suffix = element.dataset.suffix || "";

  if (Number.isNaN(target)) return;

  if (prefersReducedMotion) {
    element.textContent = target.toFixed(decimals) + suffix;
    return;
  }

  const duration = 1200;
  const start = performance.now();

  function frame(now) {

    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    element.textContent =
      (target * eased).toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

if ("IntersectionObserver" in window && counters.length) {

  const counterObserver = new IntersectionObserver(
    (entries, instance) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          runCounter(entry.target);
          instance.unobserve(entry.target);

        }

      });

    },
    { threshold: 0.6 }
  );

  counters.forEach((element) => counterObserver.observe(element));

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


      /* Make sure shown cards are visible */

      if (shouldShow) {

        requestAnimationFrame(() => {

          card.classList.add("visible");

        });

      }

    });


    /* When only 1-2 cards remain, let them use the full row */

    const visibleCards = cards.filter(
      (card) => !card.classList.contains("hidden")
    );

    cards.forEach((card) => {

      card.classList.toggle(
        "solo",
        visibleCards.length === 1 && !card.classList.contains("hidden")
      );

    });

  });

});


/* ==========================================
   TERMINAL TYPING EFFECT
========================================== */

const typing = $(".typing");

const commands = [
  "docker compose up -d --build",
  "kubectl apply -f k8s/",
  "kubectl get pods",
  "aws s3 sync . s3://portfolio",
  "git push origin main",
  "docker ps",
  "kubectl rollout status deploy/flask-web",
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


/* Start typing (shows a static command if motion is reduced) */

if (typing && prefersReducedMotion) {

  typing.textContent = commands[0];

} else {

  typeCommand();

}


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
            behavior: prefersReducedMotion ? "auto" : "smooth",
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
        window.innerWidth <= 950 ||
        prefersReducedMotion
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

    /* Keeps external links safe */

    link.setAttribute(
      "rel",
      "noopener noreferrer"
    );

  });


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