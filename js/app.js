/* =========================
   Navbar background change on scroll
========================= */
$(window).on('scroll', function () {
  if ($(this).scrollTop() > 50) {
    $('.custom-navbar').addClass('scrolled');
  } else {
    $('.custom-navbar').removeClass('scrolled');
  }
});

/* =========================
   Active Menu Handling (FIXED)
========================= */
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const currentPage = window.location.pathname.split("/").pop();

  /* -------- Page-based active (set once) -------- */
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  /* -------- Scroll-based active (SECTION LINKS ONLY) -------- */
  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute("href");

      // ✅ ONLY touch section links (#about, #contact)
      if (href.startsWith("#")) {
        link.classList.remove("active");

        if (currentSection && href === `#${currentSection}`) {
          link.classList.add("active");
        }
      }
    });
  });
});
