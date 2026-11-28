document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;

  // ICON INITIALIZATION
  function refreshIcons() {
    if (window.lucide) {
      lucide.createIcons();
    }
  }

  // RENDER SKILLS
  const skillGrid = document.getElementById("skillGrid");

  skillGrid.innerHTML = data.skills.map(skill => `
    <div class="skill-card">
      <i data-lucide="${skill.icon}" style="color:${skill.color}"></i>
      <div>${skill.name}</div>
    </div>
  `).join("");

  // RENDER SERVICES
  const serviceGrid = document.getElementById("serviceGrid");

  serviceGrid.innerHTML = data.services.map(service => `
    <article class="service-card">
      <div class="service-icon"
           style="--icon-color:${service.color};--icon-bg:${service.color}18">
        <i data-lucide="${service.icon}"></i>
      </div>
      <h3>${service.title}</h3>
      <p>${service.description}</p>
    </article>
  `).join("");

  // RENDER PROJECTS
  const projectGrid = document.getElementById("projectGrid");

  projectGrid.innerHTML = data.projects.map(project => `
    <article class="project-card"
      style="--project-color:${project.color};--project-bg:${project.background}">

      <div class="project-top">
        <div class="project-icon">
          <i data-lucide="${project.icon}"></i>
        </div>
        <span class="project-category">${project.category}</span>
      </div>

      <h3>${project.title}</h3>
      <p>${project.description}</p>

      <div class="project-tech">
        ${project.technologies.map(tech =>
          `<span>${tech}</span>`
        ).join("")}
      </div>

            <div class="project-actions">
        <a href="${project.link}"
           target="_blank"
           rel="noopener noreferrer"
           class="project-link">
          Live Demo <i data-lucide="external-link"></i>
        </a>

        <a href="#reviews"
           class="project-link review-link"
           data-project="${project.title}">
          Review this project <i data-lucide="arrow-right"></i>
        </a>
      </div>

    </article>
  `).join("");

  // THEME TOGGLE
  const themeToggle = document.getElementById("themeToggle");

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    themeToggle.innerHTML = dark
      ? '<i data-lucide="moon"></i>'
      : '<i data-lucide="sun"></i>';

    refreshIcons();
  });

  // NAVIGATION ACTIVE STATE
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .top-nav a");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  }, {
    threshold: 0.25,
    rootMargin: "-70px 0px -25% 0px"
  });

  sections.forEach(section => observer.observe(section));

  // FOOTER YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

  // CHATBOT ELEMENTS
  const chatLauncher = document.getElementById("chatLauncher");
  const chatWindow = document.getElementById("chatWindow");
  const closeChat = document.getElementById("closeChat");
  const minimizeChat = document.getElementById("minimizeChat");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  // OPEN CHAT
  function openChat() {
    chatWindow.classList.add("open");
    chatLauncher.style.display = "none";

    setTimeout(() => chatInput.focus(), 200);
  }

  // CLOSE CHAT
  function closeChatWindow() {
    chatWindow.classList.remove("open");
    chatLauncher.style.display = "grid";
  }

  chatLauncher.addEventListener("click", openChat);
  closeChat.addEventListener("click", closeChatWindow);
  minimizeChat.addEventListener("click", closeChatWindow);

     // লেখার ভেতরের লিঙ্ক ও ইমেইলকে ক্লিকযোগ্য বানায় (নিরাপদভাবে)
  function linkify(text) {
    const div = document.createElement("div");
    div.textContent = text;

    const style = 'style="text-decoration:underline;font-weight:700;"';

    return div.innerHTML.replace(
      /(https?:\/\/[^\s<]+)|([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g,
      (match, url, email) => {
        if (url) {
          return `<a href="${url}" target="_blank" rel="noopener noreferrer" ${style}>${url}</a>`;
        }
        return `<a href="mailto:${email}" ${style}>${email}</a>`;
      }
    );
  }
  // ADD MESSAGE (type = "user" or "bot")
  function addMessage(message, type) {
    const bubble = document.createElement("div");

    bubble.className = `message ${type}-message`;
    bubble.innerHTML = linkify(message);

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // CHATBOT RESPONSES
  function getResponse(message) {
    const text = message.toLowerCase();

    if (/\b(hello|hi|hey)\b/.test(text)) {
      return "Hello! 👋 Welcome to Marzia's portfolio. How can I help you today?";
    }

    if (text.includes("service")) {
      return `Marzia offers these services:

• AI Chatbot Development
• Business Automation
• Backend Development
• Data Analysis

Would you like to discuss a project?`;
    }

    if (
      text.includes("project") ||
      text.includes("work") ||
      text.includes("demo")
    ) {
      return `Here are Marzia's featured projects:

1. SmartBiz AI – Business Automation
2. Velvet Bow – Fashion AI Chatbot
3. E-Commerce Analytics – Data Analysis Dashboard

You can visit each project using the Live Demo buttons in the Projects section!`;
    }

    if (
      text.includes("skill") ||
      text.includes("technology")
    ) {
      return `Marzia works with:

• Python & JavaScript
• FastAPI & Streamlit
• Gemini API & Groq API
• SQLite
• REST APIs
• n8n Automation
• HTML & CSS

Check the Skills section for more!`;
    }

    if (
      text.includes("review") ||
      text.includes("feedback")
    ) {
      return `Marzia values feedback and professional collaboration.

You can share your feedback through the Reviews section or send an email to:

jolimarzia17@gmail.com`;
    }

    if (
      text.includes("contact") ||
      text.includes("email") ||
      text.includes("whatsapp") ||
      text.includes("linkedin")
    ) {
      return `You can contact Marzia through:

Email: jolimarzia17@gmail.com

WhatsApp: Use the WhatsApp link on this page.

LinkedIn: https://www.linkedin.com/in/marzia-joli-004817440

She would love to hear from you!`;
    }

    if (
      text.includes("about") ||
      text.includes("marzia")
    ) {
      return `Marzia Begum Joli is an AI Engineer and Backend Developer based in Dhaka, Bangladesh.

She enjoys building AI-powered applications, chatbots, backend systems and automation solutions.`;
    }

    if (
      text.includes("smartbiz") ||
      text.includes("automation")
    ) {
      return `SmartBiz AI is a team project focused on business automation, lead management and automated follow-ups.

Explore its Live Demo in the Projects section!`;
    }

    if (
      text.includes("velvet") ||
      text.includes("fashion")
    ) {
      return `Velvet Bow is a fashion shopping assistant chatbot built with Python, FastAPI and Gemini API.

Visit the Live Demo in the Projects section!`;
    }

    if (
      text.includes("analytics") ||
      text.includes("data analysis") ||
      text.includes("ecommerce")
    ) {
      return `The E-Commerce Analytics project is an interactive dashboard featuring:

• Sales and revenue analysis
• Customer behaviour
• Discount analysis
• Category performance
• Business insights

Visit the Live Demo in the Projects section!`;
    }

    return `Thanks for your message! 😊

I can help you explore:

• Services
• Projects
• Skills
• Reviews
• Contact information

What would you like to know?`;
  }

  // SEND MESSAGE
  function sendMessage(message) {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    addMessage(cleanMessage, "user");
    chatInput.value = "";

    const typing = document.createElement("div");
    typing.className = "message bot-message";
    typing.textContent = "Typing...";
    typing.id = "typingIndicator";

    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      typing.remove();

      const response = getResponse(cleanMessage);
      addMessage(response, "bot");
    }, 700);
  }

  // FORM SUBMIT
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendMessage(chatInput.value);
  });

  // QUICK QUESTIONS
  document.querySelectorAll(".quick-prompts button").forEach(button => {
    button.addEventListener("click", () => {
      sendMessage(button.dataset.question);
    });
  });

  // ===== REVIEWS =====
  const reviewForm = document.getElementById("reviewForm");
  const reviewName = document.getElementById("reviewName");
  const reviewProject = document.getElementById("reviewProject");
  const reviewText = document.getElementById("reviewText");
  const reviewError = document.getElementById("reviewError");
  const reviewList = document.getElementById("reviewList");
  const starButtons = document.querySelectorAll("#starRating button");

  const REVIEW_KEY = "portfolioReviews";
  let selectedRating = 0;

  // Project dropdown (data.js থেকে)
  reviewProject.innerHTML = data.projects
    .map(project => `<option value="${project.title}">${project.title}</option>`)
    .join("");

  // নিরাপদ টেক্সট (HTML ইনজেকশন আটকাতে)
  function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }

  // Star highlight
  function paintStars(count, className) {
    starButtons.forEach(button => {
      button.classList.toggle(
        className,
        Number(button.dataset.value) <= count
      );
    });
  }

  starButtons.forEach(button => {
    button.addEventListener("mouseenter", () => {
      paintStars(Number(button.dataset.value), "hover");
    });

    button.addEventListener("mouseleave", () => {
      paintStars(0, "hover");
    });

    button.addEventListener("click", () => {
      selectedRating = Number(button.dataset.value);
      paintStars(selectedRating, "active");
      reviewError.textContent = "";
    });
  });

  // Load / save
  function loadReviews() {
    try {
      return JSON.parse(localStorage.getItem(REVIEW_KEY)) || [];
    } catch (error) {
      return [];
    }
  }

  function saveReviews(reviews) {
    try {
      localStorage.setItem(REVIEW_KEY, JSON.stringify(reviews));
    } catch (error) {
      console.error("Could not save reviews:", error);
    }
  }

  // Show reviews
  function renderReviews() {
    const reviews = loadReviews();

    if (reviews.length === 0) {
      reviewList.innerHTML = `
        <div class="review-empty">
          No reviews yet. Be the first to leave feedback!
        </div>
      `;
      return;
    }

    reviewList.innerHTML = reviews.map(review => `
      <article class="review-item">
        <div class="review-top">
          <strong>${escapeHTML(review.name)}</strong>
          <span class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span>
        </div>
        <span class="review-project">${escapeHTML(review.project)}</span>
        <p>${escapeHTML(review.text)}</p>
        <small class="review-date">${escapeHTML(review.date)}</small>
      </article>
    `).join("");
  }

  // Submit
  reviewForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = reviewName.value.trim();
    const text = reviewText.value.trim();

    if (!name) {
      reviewError.textContent = "Please enter your name.";
      return;
    }

    if (selectedRating === 0) {
      reviewError.textContent = "Please select a star rating.";
      return;
    }

    if (!text) {
      reviewError.textContent = "Please write your feedback.";
      return;
    }

    const reviews = loadReviews();

    reviews.unshift({
      name: name,
      project: reviewProject.value,
      rating: selectedRating,
      text: text,
      date: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    });

    saveReviews(reviews);
    renderReviews();

    reviewForm.reset();
    selectedRating = 0;
    paintStars(0, "active");
    reviewError.textContent = "";
  });

  renderReviews();

    // ===== MOTION & INTERACTIONS =====
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) স্ক্রল প্রগ্রেস বার
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = percent + "%";
  }, { passive: true });

  // 2) স্ক্রল করলে কার্ড ভেসে ওঠা
  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .service-card, .project-card, .reviews-layout > *, .contact-card"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        el.classList.add("show");
        revealObserver.unobserve(el);

        // অ্যানিমেশন শেষ হলে ক্লাস সরাও, যাতে hover ইফেক্ট ঠিক চলে
        setTimeout(() => {
          el.classList.remove("reveal", "show");
          el.style.transitionDelay = "";
        }, 1100);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    revealTargets.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (index % 4) * 90 + "ms";
      revealObserver.observe(el);
    });
  }

  // 3) হিরোতে টাইপিং ইফেক্ট
  const heroRole = document.querySelector(".hero h2");

  if (heroRole && !reduceMotion) {
    const roles = ["AI Engineer", "Backend Developer", "AI Chatbot Builder"];

    heroRole.style.minHeight = "1.4em";
    heroRole.innerHTML = '<span id="typedText"></span><span class="typed-cursor"></span>';

    const typedText = document.getElementById("typedText");
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const word = roles[roleIndex];

      charIndex += deleting ? -1 : 1;
      typedText.textContent = word.slice(0, charIndex);

      let delay = deleting ? 45 : 90;

      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }

      setTimeout(tick, delay);
    };

    tick();
  }

  // 4) মাউস নিলে কার্ড 3D হেলে যাওয়া (শুধু ডেস্কটপে)
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".project-card, .service-card, .skill-card").forEach(card => {
      card.addEventListener("mousemove", event => {
        if (card.classList.contains("reveal")) return;

        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        card.style.transform =
          `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-5px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 5) প্রজেক্ট কার্ডে ক্লিক করলে Live Demo খোলা
  document.querySelectorAll(".project-card").forEach((card, index) => {
    const project = data.projects[index];
    if (!project) return;

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");

    const openProject = () => window.open(project.link, "_blank", "noopener");

    card.addEventListener("click", event => {
      if (event.target.closest("a")) return;
      openProject();
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter") openProject();
    });
  });

  // 6) সার্ভিস কার্ডে ক্লিক করলে Contact সেকশনে যাওয়া
  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("click", () => {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });
    // "Review this project" ক্লিক করলে Reviews সেকশনে গিয়ে প্রজেক্ট সিলেক্ট হবে
  document.querySelectorAll(".review-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();

      const select = document.getElementById("reviewProject");
      if (select) select.value = link.dataset.project;

      document.getElementById("reviews").scrollIntoView({ behavior: "smooth" });

      setTimeout(() => {
        document.getElementById("reviewName").focus({ preventScroll: true });
      }, 700);
    });
  });
  // ===== PROJECTS: 3D LANDSCAPE SLIDER =====
  const projGrid = document.getElementById("projectGrid");
  const projCards = projGrid ? Array.from(projGrid.querySelectorAll(".project-card")) : [];

  if (projGrid && projCards.length) {
    // পুরোনো tilt ও reveal ইফেক্টের সঙ্গে বিরোধ আটকানো
    const fixStyle = document.createElement("style");
    fixStyle.textContent = ".project-grid .project-card{transform:none !important;}";
    document.head.appendChild(fixStyle);

    projCards.forEach(card => {
      card.classList.remove("reveal", "show");
      card.style.transitionDelay = "";
    });

    projGrid.style.position = "relative";
    projGrid.style.scrollSnapType = "none";
    projGrid.style.scrollBehavior = "auto";

    // তীর বাটন ও ডট
    const nav = document.createElement("div");
    nav.className = "project-nav";
    nav.innerHTML = `
      <button type="button" id="projPrev" aria-label="Previous project">‹</button>
      <div class="project-dots">${projCards.map(() => "<span></span>").join("")}</div>
      <button type="button" id="projNext" aria-label="Next project">›</button>
    `;
    projGrid.insertAdjacentElement("afterend", nav);

    const dots = Array.from(nav.querySelectorAll(".project-dots span"));

    // সেটিংস (ইচ্ছামতো বদলাতে পারেন)
    const TILT = 38;         // পাশের কার্ড কতটা হেলবে (ডিগ্রি)
    const BASE_SPEED = 0.6;  // অটো মুভের গতি
    const GAP = 28;

    const state = projCards.map(() => ({ rot: 0, sc: 1, z: 0, br: 1 }));

    let dir = 1;
    let boost = 0;
    let hoverCard = null;
    let dragging = false;
    let moved = false;
    let pauseUntil = 0;
    let activeIndex = -1;
    let visible = true;
    let lastTime = performance.now();
    let lastY = window.scrollY;

    const pause = ms => { pauseUntil = performance.now() + ms; };

    function cardLeft(card) {
      return card.offsetLeft - (projGrid.clientWidth - card.offsetWidth) / 2;
    }

    function goTo(i) {
      const index = Math.max(0, Math.min(projCards.length - 1, i));
      pause(3000);
      projGrid.scrollTo({ left: cardLeft(projCards[index]), behavior: "smooth" });
    }

    // শুরুতে মাঝের কার্ড কেন্দ্রে
    projGrid.scrollLeft = cardLeft(projCards[Math.floor(projCards.length / 2)]);
    let pos = projGrid.scrollLeft;

    // পেজ স্ক্রলে দিক ও গতি বদলানো
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (!dy) return;

      dir = dy > 0 ? 1 : -1;
      boost = Math.min(boost + Math.abs(dy) * 0.12, 12);
    }, { passive: true });

    // সেকশন চোখের সামনে না থাকলে কাজ বন্ধ
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
      }).observe(projGrid);
    }

    // hover করলে থামা ও বড় হওয়া
    projCards.forEach(card => {
      card.addEventListener("mouseenter", () => { hoverCard = card; });
      card.addEventListener("mouseleave", () => {
        hoverCard = null;
        pause(800);
      });
    });

    // মাউস দিয়ে টেনে সরানো
    let startX = 0;
    let startScroll = 0;

    projGrid.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = event.clientX;
      startScroll = projGrid.scrollLeft;
      projGrid.classList.add("dragging");
    });

    window.addEventListener("pointermove", event => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      projGrid.scrollLeft = startScroll - dx;
    });

    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      projGrid.classList.remove("dragging");
      pause(1500);
    });

    // টানার পর ভুলে Live Demo খুলে যাওয়া আটকানো
    projGrid.addEventListener("click", event => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    }, true);

    projGrid.addEventListener("dragstart", event => event.preventDefault());

    // ফোনে টাচ বা পাশে স্ক্রল করলে অটো মুভ কিছুক্ষণ থামবে
    projGrid.addEventListener("touchstart", () => pause(2500), { passive: true });
    projGrid.addEventListener("wheel", event => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) pause(2500);
    }, { passive: true });

    // তীর বাটন ও ডট
    document.getElementById("projPrev").addEventListener("click", () => goTo(activeIndex - 1));
    document.getElementById("projNext").addEventListener("click", () => goTo(activeIndex + 1));

    dots.forEach((dot, i) => {
      dot.style.cursor = "pointer";
      dot.addEventListener("click", () => goTo(i));
    });

    // মূল অ্যানিমেশন লুপ
    function frame(now) {
      const dt = Math.min(now - lastTime, 50) / 16.7;
      lastTime = now;

      if (visible) {
        const minPos = cardLeft(projCards[0]);
        const maxPos = Math.min(
          cardLeft(projCards[projCards.length - 1]),
          projGrid.scrollWidth - projGrid.clientWidth
        );

        // টানা, টাচ বা তীরে সরলে অবস্থান মিলিয়ে নেওয়া
        if (Math.abs(projGrid.scrollLeft - pos) > 2) pos = projGrid.scrollLeft;

        const idle = !hoverCard && !dragging && now > pauseUntil;

        if (idle && maxPos > minPos) {
          pos += dir * (BASE_SPEED + boost) * dt;

          if (pos >= maxPos) { pos = maxPos; dir = -1; }
          else if (pos <= minPos) { pos = minPos; dir = 1; }

          projGrid.scrollLeft = pos;
        }

        boost *= Math.pow(0.94, dt);

        // 3D ইফেক্ট
        const half = projGrid.clientWidth / 2;
        const ease = 1 - Math.pow(0.88, dt);
        let nearest = 0;
        let nearestDist = Infinity;

        projCards.forEach((card, i) => {
          const center = card.offsetLeft + card.offsetWidth / 2 - projGrid.scrollLeft;
          const t = Math.max(-1.6, Math.min(1.6, (center - half) / (card.offsetWidth + GAP)));
          const dist = Math.abs(t);

          if (dist < nearestDist) {
            nearestDist = dist;
            nearest = i;
          }

          const hovered = card === hoverCard;
          const s = state[i];

          const targetRot = hovered ? 0 : -t * TILT;
          const targetScale = (1 - Math.min(dist, 1.2) * 0.14) * (hovered ? 1.08 : 1);
          const targetZ = hovered ? 60 : -Math.min(dist, 1.2) * 140;
          const targetBright = 1 - Math.min(dist, 1) * 0.28;

          s.rot += (targetRot - s.rot) * ease;
          s.sc += (targetScale - s.sc) * ease;
          s.z += (targetZ - s.z) * ease;
          s.br += (targetBright - s.br) * ease;

          card.style.rotate = `0 1 0 ${s.rot.toFixed(2)}deg`;
          card.style.scale = s.sc.toFixed(3);
          card.style.translate = `0 0 ${s.z.toFixed(1)}px`;
          card.style.filter = `brightness(${s.br.toFixed(2)})`;
          card.style.zIndex = hovered ? 20 : 10 - Math.round(dist * 4);
        });

        if (nearest !== activeIndex) {
          activeIndex = nearest;
          dots.forEach((dot, i) => dot.classList.toggle("active", i === nearest));
          projCards.forEach((card, i) => card.classList.toggle("is-active", i === nearest));
        }
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }
  // INITIALIZE ICONS
  refreshIcons();
});

/* =========================================
   GALAXY FLOWING PARTICLE WAVE
   Home background only
========================================= */

(() => {
    function initGalaxyWave() {
        const home = document.querySelector("#home");

        if (!home || home.querySelector(".galaxy-canvas")) return;

        const canvas = document.createElement("canvas");
        canvas.className = "galaxy-canvas";
        home.prepend(canvas);

        const ctx = canvas.getContext("2d");

        let width = 0;
        let height = 0;
        let particles = [];
        let frame = 0;

        const isMobile = window.innerWidth < 600;
        const particleCount = isMobile ? 240 : 650;

        const mouse = { x: -1000, y: -1000 };

        const colors = [
            [126, 87, 255],
            [91, 135, 255],
            [164, 112, 255],
            [64, 190, 255],
            [190, 150, 255]
        ];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        function resizeCanvas() {
            const rect = home.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            particles = [];

            for (let i = 0; i < particleCount; i++) {
                const x = Math.random() * width;

                // Flowing galaxy wave distribution
                const wave =
                    Math.sin(x * 0.006) * height * 0.17 +
                    Math.sin(x * 0.013) * height * 0.055;

                const centerY = height * 0.53 + wave;

                const spread = (Math.random() + Math.random() - 1)
                    * height * 0.48;

                particles.push({
                    x,
                    baseY: centerY + spread,
                    size: Math.random() * 1.45 + 0.35,
                    phase: Math.random() * Math.PI * 2,
                    speed: Math.random() * 0.45 + 0.12,
                    amplitude: Math.random() * 9 + 2,
                    color: colors[
                        Math.floor(Math.random() * colors.length)
                    ],
                    opacity: Math.random() * 0.65 + 0.25
                });
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);

            frame += 0.012;

            particles.forEach(p => {
                let x = p.x;
                let y = p.baseY +
                    Math.sin(frame + p.phase + p.x * 0.003)
                    * p.amplitude;

                // Gentle mouse interaction
                const dx = x - mouse.x;
                const dy = y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100 && distance > 0) {
                    const force = (100 - distance) / 100;
                    x += (dx / distance) * force * 12;
                    y += (dy / distance) * force * 12;
                }

                const pulse =
                    0.65 + Math.sin(frame * 2 + p.phase) * 0.3;

                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);

                ctx.fillStyle =
                    `rgba(${p.color.join(",")}, ${p.opacity * pulse})`;

                ctx.shadowBlur = p.size > 1.2 ? 8 : 4;
                ctx.shadowColor =
                    `rgba(${p.color.join(",")}, 0.8)`;

                ctx.fill();

                // Slow horizontal particle drift
                p.x += p.speed * 0.08;

                if (p.x > width + 2) {
                    p.x = -2;
                }
            });

            ctx.shadowBlur = 0;

            if (!reducedMotion) {
                requestAnimationFrame(animate);
            }
        }

        home.addEventListener("mousemove", event => {
            const rect = canvas.getBoundingClientRect();

            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        });

        home.addEventListener("mouseleave", () => {
            mouse.x = -1000;
            mouse.y = -1000;
        });

        resizeCanvas();

        window.addEventListener("resize", resizeCanvas);

        animate();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initGalaxyWave);
    } else {
        initGalaxyWave();
    }
})();
