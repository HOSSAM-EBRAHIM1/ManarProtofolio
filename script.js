(function () {
  const root = document.documentElement;
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggle = document.getElementById("themeToggle");
  const typedText = document.getElementById("typedText");

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href");
      return href ? document.querySelector(href) : null;
    })
    .filter(Boolean);


  // ======================
  // Typewriter Effect
  // ======================

  const roles = [
    "Content Writer",
    "Copywriter",
    "Content Strategist",
    "Communication Specialist"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypewriter() {
    if (!typedText) return;

    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedText.textContent = current.slice(0, charIndex);

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === current.length) {
      speed = 1300;
      isDeleting = true;
    } 
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 420;
    }

    window.setTimeout(runTypewriter, speed);
  }



  // ======================
  // Mobile Menu
  // ======================

  if (menuToggle && primaryNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = primaryNav.classList.toggle("is-open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });


    navLinks.forEach((link) => {

      link.addEventListener("click", () => {

        primaryNav.classList.remove("is-open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }



  // ======================
  // Theme Toggle
  // ======================

  function setTheme(theme) {

    root.setAttribute(
      "data-theme",
      theme
    );


    try {

      localStorage.setItem(
        "portfolio-theme",
        theme
      );

    } catch (error) {

      console.log(
        "localStorage unavailable"
      );

    }

  }


  let savedTheme = null;


  try {

    savedTheme = localStorage.getItem(
      "portfolio-theme"
    );

  } catch (error) {

    console.log(
      "localStorage unavailable"
    );

  }


  if (
    savedTheme === "light" ||
    savedTheme === "dark"
  ) {

    setTheme(savedTheme);

  }



  if (themeToggle) {

    themeToggle.addEventListener(
      "click",
      () => {

        const current =
          root.getAttribute("data-theme") === "light"
            ? "light"
            : "dark";


        setTheme(
          current === "dark"
            ? "light"
            : "dark"
        );

      }
    );

  }



  // ======================
  // Contact Form
  // ======================

  const contactForm =
    document.getElementById("contactForm");

  const formStatus =
    document.getElementById("formStatus");


  if (contactForm) {

    contactForm.addEventListener(
      "submit",
      (event) => {

        event.preventDefault();


        const name =
          document.getElementById("name")?.value.trim();


        const email =
          document.getElementById("email")?.value.trim();


        const message =
          document.getElementById("message")?.value.trim();



        if (!name || !email || !message) {

          if (formStatus) {

            formStatus.textContent =
              "Please complete all fields.";

          }

          return;

        }



        const subject =
          encodeURIComponent(
            `Portfolio Contact - ${name}`
          );


        const body =
          encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
          );


        const mailtoUrl =
          `mailto:manar3166@gmail.com?subject=${subject}&body=${body}`;


        window.location.href = mailtoUrl;



        if (formStatus) {

          formStatus.textContent =
            "Email draft opened in your mail app.";

        }

      }
    );

  }




  // ======================
  // Scroll Reveal + Active Nav
  // ======================

  const revealEls =
    document.querySelectorAll(".reveal");



  if ("IntersectionObserver" in window) {


    const revealObserver =
      new IntersectionObserver(
        (entries, observer) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                "visible"
              );

              observer.unobserve(
                entry.target
              );

            }

          });

        },
        {
          threshold: 0.15,
          rootMargin: "0px 0px -8% 0px"
        }
      );



    revealEls.forEach((el) => {

      revealObserver.observe(el);

    });




    const activeObserver =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (!entry.isIntersecting)
              return;


            const id =
              entry.target.getAttribute("id");


            navLinks.forEach((link) => {

              const isActive =
                link.getAttribute("href") === `#${id}`;


              link.classList.toggle(
                "active",
                isActive
              );

            });

          });

        },
        {
          threshold: 0.45,
          rootMargin: "-15% 0px -35% 0px"
        }
      );



    sections.forEach((section) => {

      activeObserver.observe(section);

    });



  } else {


    // Fallback for old browsers

    revealEls.forEach((el) => {

      el.classList.add(
        "visible"
      );

    });

  }



  // Start Typewriter

  runTypewriter();


})();
