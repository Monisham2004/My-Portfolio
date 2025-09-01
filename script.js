// Navbar active link on scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) { current = section.getAttribute("id"); }
      });

      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) { link.classList.add("active"); }
      });

      // Reveal sections with fade effect
      sections.forEach(section => {
        if (scrollY + window.innerHeight > section.offsetTop + 100) {
          section.classList.add("visible");
        }
      });
    });

    // Initial trigger
    window.dispatchEvent(new Event('scroll'));