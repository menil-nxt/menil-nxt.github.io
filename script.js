/* ==========================================================================
   MENIL JOTANIYA — INTERACTION & MOTION ENGINE
   Stack: Vanilla JS + GSAP (ScrollTrigger) + Lenis + EmailJS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isPointerFine = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  // ------------------------------------------------------------------------
  // 1. Dynamic Year & Live IST Clock (Rajkot, India)
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const localTimeEl = document.getElementById("local-time");
  const updateClock = () => {
    if (!localTimeEl) return;
    try {
      const now = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      localTimeEl.textContent = `${now} IST`;
    } catch {
      localTimeEl.textContent = "UTC+05:30 IST";
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  // ------------------------------------------------------------------------
  // 2. Lenis Smooth Scrolling + GSAP ScrollTrigger Sync
  // ------------------------------------------------------------------------
  let lenis = null;
  if (!prefersReducedMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  } else if (
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined"
  ) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Smooth anchor scrolling with Lenis support
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      closeMobileDrawer();
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -64 });
      } else {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  // ------------------------------------------------------------------------
  // 3. Preloader (<1.8s Meaningful State Hydration) + Skip Intro
  // ------------------------------------------------------------------------
  const preloader = document.getElementById("preloader");
  const preloaderState = document.getElementById("preloader-state");
  const preloaderCounter = document.getElementById("preloader-counter");
  const preloaderBar = document.getElementById("preloader-bar");
  const skipIntroBtn = document.getElementById("skip-intro");

  let introSkipped = false;

  const runHeroEntrance = () => {
    if (prefersReducedMotion || typeof gsap === "undefined") return;
    gsap.from(".hero-display .line-inner", {
      yPercent: 110,
      duration: 0.85,
      stagger: 0.1,
      ease: "power4.out",
      clearProps: "transform",
    });
    gsap.from(".hero-statement, .hero-portrait-col", {
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      delay: 0.15,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });
  };

  const finishPreloader = () => {
    if (!preloader || preloader.classList.contains("is-done")) return;
    preloader.classList.add("is-done");
    if (typeof gsap !== "undefined" && !prefersReducedMotion && !introSkipped) {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          preloader.style.display = "none";
          runHeroEntrance();
        },
      });
    } else {
      preloader.style.display = "none";
      runHeroEntrance();
    }
  };

  if (preloader && !prefersReducedMotion) {
    const duration = 1250; // 1.25s smooth 60fps progress curve
    const startTime = performance.now();
    const states = [
      { at: 0, label: "STATE: INIT" },
      { at: 38, label: "STATE: HYDRATE_UI" },
      { at: 82, label: "STATE: READY" },
    ];

    const animateLoader = (now) => {
      if (introSkipped) return;
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / duration);
      // Smooth ease-out-cubic curve so progress feels natural and readable
      const eased = 1 - Math.pow(1 - linear, 3);
      const progress = Math.round(eased * 100);

      if (preloaderCounter) {
        preloaderCounter.textContent = `${String(progress).padStart(2, "0")}%`;
      }
      if (preloaderBar) {
        preloaderBar.style.transform = `scaleX(${eased})`;
      }

      const matched = states.filter((s) => progress >= s.at).pop();
      if (matched && preloaderState) {
        preloaderState.textContent = matched.label;
      }

      if (linear < 1) {
        requestAnimationFrame(animateLoader);
      } else {
        setTimeout(finishPreloader, 160);
      }
    };

    requestAnimationFrame(animateLoader);
  } else if (preloader) {
    preloader.style.display = "none";
    runHeroEntrance();
  }

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener("click", () => {
      introSkipped = true;
      finishPreloader();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (preloader && !preloader.classList.contains("is-done")) {
        introSkipped = true;
        finishPreloader();
      }
      if (caseStudyView && caseStudyView.classList.contains("is-open")) {
        closeCaseStudy();
      }
      closeMobileDrawer();
    }
  });

  // ------------------------------------------------------------------------
  // 4. Scroll-Linked Section Reveals & Active Nav Highlight
  // ------------------------------------------------------------------------
  if (!prefersReducedMotion && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.utils.toArray(".project-entry, .skill-block, .edu-row").forEach((el) => {
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  const navItems = document.querySelectorAll(".primary-nav .nav-item, .mobile-dock .dock-item[data-section]");
  const trackedSections = document.querySelectorAll("main section[id]");
  if (trackedSections.length && navItems.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((item) => {
              item.classList.toggle("active", item.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  // ------------------------------------------------------------------------
  // 5. Theme Toggle (Obsidian Dark vs. Warm Paper) & View Mode Toggle
  // ------------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  const applyTheme = (isPaper) => {
    document.body.classList.toggle("paper-mode", isPaper);
    if (themeLabel) themeLabel.textContent = isPaper ? "DARK" : "PAPER";
  };

  if (localStorage.getItem("portfolio-theme") === "paper") {
    applyTheme(true);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isPaper = !document.body.classList.contains("paper-mode");
      applyTheme(isPaper);
      localStorage.setItem("portfolio-theme", isPaper ? "paper" : "dark");
    });
  }

  const viewToggle = document.getElementById("view-mode-toggle");
  const viewLabel = document.getElementById("view-mode-label");
  if (viewToggle) {
    viewToggle.addEventListener("click", () => {
      const isList = document.body.classList.toggle("list-view");
      viewToggle.setAttribute("aria-pressed", String(isList));
      if (viewLabel) viewLabel.textContent = isList ? "GRID VIEW" : "LIST VIEW";
    });
  }

  // ------------------------------------------------------------------------
  // 6. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileLabel = document.getElementById("mobile-menu-label");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileBtn.setAttribute("aria-expanded", "false");
    if (mobileLabel) mobileLabel.textContent = "MENU";
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const willOpen = !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", willOpen);
      mobileDrawer.setAttribute("aria-hidden", String(!willOpen));
      mobileBtn.setAttribute("aria-expanded", String(willOpen));
      if (mobileLabel) mobileLabel.textContent = willOpen ? "CLOSE" : "MENU";
    });
  }

  // ------------------------------------------------------------------------
  // 7. Custom Context Cursor & Magnetic Buttons (Desktop Pointer Only)
  // ------------------------------------------------------------------------
  const cursor = document.getElementById("custom-cursor");
  const cursorLabel = document.getElementById("cursor-label");

  if (isPointerFine && !prefersReducedMotion && cursor) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const text = el.getAttribute("data-cursor");
        if (text && cursorLabel) {
          cursorLabel.textContent = text;
          cursor.classList.add("is-labeled");
        }
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-labeled");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7b. Portrait Profile Reveal (Unexpected, Accessible Interaction)
  // ------------------------------------------------------------------------
  const portrait = document.querySelector(".portrait-box");
  if (portrait) {
    const togglePortrait = () => {
      const revealed = portrait.classList.toggle("is-revealed");
      portrait.setAttribute("aria-expanded", String(revealed));
      const reveal = portrait.querySelector(".portrait-reveal");
      if (reveal) reveal.setAttribute("aria-hidden", String(!revealed));
    };

    portrait.addEventListener("click", togglePortrait);
    portrait.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePortrait();
      }
    });
  }

  // ------------------------------------------------------------------------
  // 8. Signature Moment: Interactive State & Architecture Inspector
  // ------------------------------------------------------------------------
  const patterns = {
    hooks: {
      tag: "PATTERN 01 // ISOLATION",
      desc: "Business logic and API fetching live inside dedicated custom hooks, keeping UI components declarative, testable, and easy to refactor.",
      code: `const useRestaurantMenu = (resId) => {\n  const [menu, setMenu] = useState(null);\n  useEffect(() => { fetchMenu(resId).then(setMenu); }, [resId]);\n  return menu; // Pure UI consumes data without fetch noise\n};`,
    },
    redux: {
      tag: "PATTERN 02 // PREDICTABLE STATE",
      desc: "Redux Toolkit slices coordinate asynchronous cart mutations (add, remove, persist) across multiple routes with zero prop-drilling.",
      code: `const cartSlice = createSlice({\n  name: "cart",\n  initialState: { items: [] },\n  reducers: {\n    addItem: (state, action) => { state.items.push(action.payload); },\n    clearCart: (state) => { state.items.length = 0; }\n  }\n});`,
    },
    dom: {
      tag: "PATTERN 03 // ZERO-LIB PRECISION",
      desc: "In Domain Flow Simulator, event delegation and local state objects drive real-time form validation and reload-free checkout with zero external dependencies.",
      code: `form.addEventListener("input", (e) => {\n  const { name, value } = e.target;\n  localState[name] = validateField(name, value);\n  renderCheckoutSummary(localState);\n});`,
    },
  };

  const inspectorTabs = document.querySelectorAll(".inspector-tab");
  const inspectorTag = document.getElementById("inspector-tag");
  const inspectorDesc = document.getElementById("inspector-desc");
  const inspectorCode = document.getElementById("inspector-code");
  const flowNodes = document.querySelectorAll(".flow-node");
  const inspectorBody = document.getElementById("inspector-body");
  const tabKeys = ["hooks", "redux", "dom"];

  const activateInspectorTab = (key) => {
    const data = patterns[key];
    if (!data) return;

    const activeIdx = tabKeys.indexOf(key);
    inspectorTabs.forEach((t) => {
      const isMatch = t.dataset.tab === key;
      t.classList.toggle("active", isMatch);
      t.setAttribute("aria-selected", String(isMatch));
      if (isMatch && window.innerWidth <= 768) {
        t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    if (inspectorTag) inspectorTag.textContent = data.tag;
    if (inspectorDesc) inspectorDesc.textContent = data.desc;
    if (inspectorCode) inspectorCode.textContent = data.code;
    flowNodes.forEach((node) => {
      node.classList.toggle("active", node.dataset.flow === String(activeIdx));
    });

    const codeWrap = document.querySelector(".inspector-code-wrap");
    if (codeWrap && typeof gsap !== "undefined" && !prefersReducedMotion) {
      gsap.fromTo(
        codeWrap,
        { opacity: 0.45, x: 12 },
        { opacity: 1, x: 0, duration: 0.38, ease: "power2.out" }
      );
    }
  };

  inspectorTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateInspectorTab(tab.dataset.tab));
  });

  // Touch-native horizontal swipe on State Inspector for mobile
  if (inspectorBody) {
    let touchStartX = 0;
    let touchStartY = 0;

    inspectorBody.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      },
      { passive: true }
    );

    inspectorBody.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;

        const activeTab = document.querySelector(".inspector-tab.active");
        const currentIdx = tabKeys.indexOf(activeTab?.dataset.tab || "hooks");
        const nextIdx =
          dx < 0
            ? (currentIdx + 1) % tabKeys.length
            : (currentIdx - 1 + tabKeys.length) % tabKeys.length;
        activateInspectorTab(tabKeys[nextIdx]);
      },
      { passive: true }
    );
  }

  // ------------------------------------------------------------------------
  // 9. Case Study Overlay with Seamless Curtain Transition
  // ------------------------------------------------------------------------
  const caseStudies = {
    foodstream: {
      index: "CASE STUDY // 01",
      title: "FoodStream",
      subtitle: "Solo Frontend Engineer · React.js · 2024",
      impact:
        "Built a multi-route food delivery SPA with persistent Redux cart state, live REST API aggregation, and route-level code splitting.",
      outcomes: [
        { label: "RESULT // PERFORMANCE", value: "Smaller Initial Bundle via Lazy Routes" },
        { label: "RESULT // ARCHITECTURE", value: "Zero Prop-Drilling (Redux Toolkit)" },
        { label: "RESULT // MAINTAINABILITY", value: "Logic Isolated in Custom Hooks" },
      ],
      context:
        "Owned end-to-end frontend architecture—from live API integration to responsive Tailwind layouts across mobile, tablet, and desktop.",
      problem:
        "Multi-route ordering flows break down when cart state, API fetching, and UI markup live in the same components.",
      decisions: [
        "Redux Toolkit over Context API → Predictable async cart persistence across routes without unnecessary re-renders.",
        "Parcel dynamic imports + React.lazy → Split secondary routes out of the initial JS payload.",
        "Custom React hooks → Separated REST API fetching and filtering from presentation components.",
        "Modular Tailwind primitives → Shipped consistent, responsive layouts without CSS bloat.",
      ],
      learnings:
        "Splitting routes and isolating side effects early keeps bundle size lean and components trivial to refactor.",
      github: "https://github.com/menil-nxt/NamasteReact",
      nextId: "domain-flow",
      nextTitle: "Domain Flow Simulator",
    },
    "domain-flow": {
      index: "CASE STUDY // 02",
      title: "Domain Flow Simulator",
      subtitle: "Solo Frontend Engineer · Vanilla JS · 2024",
      impact:
        "Delivered a reload-free domain search and checkout flow with real-time validation—built in pure JavaScript with zero external libraries.",
      outcomes: [
        { label: "RESULT // FOOTPRINT", value: "0 External Dependencies" },
        { label: "RESULT // UX", value: "Reload-Free Checkout & Live Validation" },
        { label: "RESULT // STACK", value: "HTML5 · CSS3 · ES6+ DOM" },
      ],
      context:
        "Engineered a complete domain purchasing simulator to prove framework-free mastery of DOM state, events, and validation.",
      problem:
        "Achieving instant, multi-step checkout feedback without page reloads or third-party state libraries.",
      decisions: [
        "Single local state object → Kept domain selection, pricing, and checkout summary in sync without DOM desync.",
        "Event delegation → Handled dynamic search results and cart actions with minimal listener overhead.",
        "Native Constraint + Custom JS Validation → Gave immediate inline error feedback before form submission.",
      ],
      learnings:
        "Managing raw DOM updates directly sharpened my understanding of why virtual DOM diffing and unidirectional data flow exist.",
      github: "https://github.com/menil-nxt/nxt_repo",
      nextId: "foodstream",
      nextTitle: "FoodStream",
    },
  };

  const caseStudyView = document.getElementById("case-study-view");
  const csContent = document.getElementById("cs-content");
  const csIndexLabel = document.getElementById("cs-index-label");
  const csCloseBtn = document.getElementById("cs-close");
  const curtain = document.getElementById("transition-curtain");
  const curtainStatus = document.getElementById("curtain-status");

  const runCurtainTransition = (label, onMidpoint) => {
    if (prefersReducedMotion || typeof gsap === "undefined" || !curtain) {
      onMidpoint();
      return;
    }
    if (curtainStatus) curtainStatus.textContent = label;
    const tl = gsap.timeline();
    tl.to(curtain, {
      y: "0%",
      duration: 0.35,
      ease: "power3.inOut",
      onComplete: onMidpoint,
    }).to(curtain, {
      y: "-100%",
      duration: 0.4,
      delay: 0.08,
      ease: "power3.inOut",
      onComplete: () => gsap.set(curtain, { y: "100%" }),
    });
  };

  const openCaseStudy = (id, pushHash = true) => {
    const cs = caseStudies[id];
    if (!cs || !caseStudyView || !csContent) return;

    if (pushHash && window.location.hash !== `#work/${id}`) {
      history.pushState({ caseStudy: id }, "", `#work/${id}`);
    }

    runCurtainTransition(`LOADING // ${cs.title.toUpperCase()}`, () => {
      if (csIndexLabel) csIndexLabel.textContent = cs.index;
      csContent.innerHTML = `
        <span class="mono-tag">${cs.subtitle}</span>
        <h2 class="cs-hero-title" id="cs-title">${cs.title}</h2>
        <p class="lead-copy">${cs.impact}</p>

        <div class="cs-outcome-strip">
          ${cs.outcomes
            .map(
              (o) => `
            <div>
              <span class="mono-tag">${o.label}</span>
              <strong>${o.value}</strong>
            </div>`
            )
            .join("")}
        </div>

        <div class="cs-grid">
          <div class="cs-block">
            <span class="mono-tag">01 // CONTEXT &amp; ROLE</span>
            <h3>Overview</h3>
            <p class="body-regular">${cs.context}</p>
          </div>
          <div class="cs-block">
            <span class="mono-tag">02 // THE PROBLEM</span>
            <h3>Challenge</h3>
            <p class="body-regular">${cs.problem}</p>
          </div>
          <div class="cs-block full">
            <span class="mono-tag">03 // DECISION → WHY</span>
            <h3>Key Engineering Decisions</h3>
            <ul>
              ${cs.decisions.map((d) => `<li>• ${d}</li>`).join("")}
            </ul>
          </div>
          <div class="cs-block full">
            <span class="mono-tag">04 // LEARNINGS</span>
            <h3>Takeaway</h3>
            <p class="body-regular">${cs.learnings}</p>
          </div>
        </div>

        <div class="cs-next-bar">
          <a href="${cs.github}" target="_blank" rel="noopener noreferrer" class="btn-outline">
            View Repository on GitHub ↗
          </a>
          <button type="button" class="btn-solid" id="cs-next-btn">
            Next Project: ${cs.nextTitle} →
          </button>
        </div>
      `;

      caseStudyView.classList.add("is-open");
      caseStudyView.setAttribute("aria-hidden", "false");
      caseStudyView.scrollTop = 0;
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();

      const nextBtn = document.getElementById("cs-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => openCaseStudy(cs.nextId));
      }
    });
  };

  function closeCaseStudy(updateHash = true) {
    if (!caseStudyView || !caseStudyView.classList.contains("is-open")) return;
    if (updateHash && window.location.hash.startsWith("#work/")) {
      history.pushState(null, "", "#work");
    }
    runCurtainTransition("RETURN // WORK INDEX", () => {
      caseStudyView.classList.remove("is-open");
      caseStudyView.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    });
  }

  document.querySelectorAll(".project-entry").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openCaseStudy(card.dataset.project);
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a")) {
        e.preventDefault();
        openCaseStudy(card.dataset.project);
      }
    });
  });

  if (csCloseBtn) {
    csCloseBtn.addEventListener("click", () => closeCaseStudy(true));
  }

  // Support browser Back/Forward & direct deep-links (#work/foodstream)
  const renderEmptyCaseStudy = (slug) => {
    if (!caseStudyView || !csContent) return;
    if (csIndexLabel) csIndexLabel.textContent = "ERR_404 // EMPTY_STATE";
    csContent.innerHTML = `
      <div class="cs-empty">
        <span class="mono-tag text-accent">STATE: PROJECT_NOT_FOUND</span>
        <h2 class="cs-hero-title" id="cs-title">Unknown route: "${slug}"</h2>
        <p class="body-regular">
          No case study matches this identifier. Select one of the available
          projects below or return to the work index.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn-solid" id="cs-open-foodstream">
            <span>Open FoodStream</span>
            <span class="btn-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="btn-outline" id="cs-open-domain">
            <span>Open Domain Flow Simulator</span>
          </button>
        </div>
      </div>
    `;
    caseStudyView.classList.add("is-open");
    caseStudyView.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();

    document
      .getElementById("cs-open-foodstream")
      ?.addEventListener("click", () => openCaseStudy("foodstream"));
    document
      .getElementById("cs-open-domain")
      ?.addEventListener("click", () => openCaseStudy("domain-flow"));
  };

  const syncCaseStudyFromHash = () => {
    const match = window.location.hash.match(/^#work\/([a-z0-9-]+)$/);
    if (match) {
      if (caseStudies[match[1]]) {
        openCaseStudy(match[1], false);
      } else {
        renderEmptyCaseStudy(match[1]);
      }
    } else if (caseStudyView && caseStudyView.classList.contains("is-open")) {
      closeCaseStudy(false);
    }
  };
  window.addEventListener("hashchange", syncCaseStudyFromHash);
  syncCaseStudyFromHash();

  // ------------------------------------------------------------------------
  // 10. Copy Email with Instant Feedback & EmailJS Form Submission
  // ------------------------------------------------------------------------
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-email-text");
  if (copyBtn && copyText && navigator.clipboard) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.email || "");
        copyText.textContent = "Copied ✓";
        setTimeout(() => {
          copyText.textContent = "Copy Email";
        }, 2000);
      } catch (err) {
        console.error("Clipboard error:", err);
      }
    });
  }

  if (typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: "fgWKG7lbcWLOOlQYe" });
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const submitText = document.getElementById("submit-text");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add("is-loading");
        submitBtn.setAttribute("aria-busy", "true");
      }
      if (submitText) submitText.textContent = "STATE: TRANSMITTING...";
      formStatus.textContent = "";
      formStatus.className = "form-feedback";

      try {
        if (typeof emailjs === "undefined") {
          throw new Error("EmailJS not loaded");
        }
        await emailjs.sendForm(
          "service_7kbqwid",
          "template_ne5mhsg",
          contactForm
        );
        formStatus.textContent = "SENT // Message delivered. I will reply within 24h.";
        formStatus.classList.add("success");
        contactForm.reset();
      } catch (err) {
        formStatus.textContent =
          "ERROR // Could not send. Please email menil.nxt@gmail.com directly.";
        formStatus.classList.add("error");
        console.error("EmailJS error:", err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove("is-loading");
          submitBtn.removeAttribute("aria-busy");
        }
        if (submitText) submitText.textContent = "Send Message";
      }
    });
  }
});
