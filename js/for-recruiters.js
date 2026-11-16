(function () {
  "use strict";

  const featureContent = {
    "ai-matching": {
      headline: "Surface your best-matched candidates in seconds, not days",
      body: "Career Unified AI compares each application with your role requirements and highlights the strongest evidence, helping your team build a focused shortlist while keeping every hiring decision in human hands.",
      bullets: [
        "Match skills, experience, qualifications, and role requirements",
        "Clear signals explaining why each candidate is relevant",
        "Recruiter-controlled shortlists with no automatic rejection"
      ],
      image: "/assets/images/recruiter-ai-matching-pexels.jpg",
      alt: "A recruiter interviewing a candidate while reviewing their CV"
    },
    applications: {
      headline: "Review the whole application, not just a filename",
      body: "Open the candidate profile, submitted CV, screening answers, and essential-criteria signals together before deciding who should move forward.",
      bullets: [
        "Profile, CV, and job-specific answers in one view",
        "Clear application status for candidates and recruiters",
        "Secure submitted-CV access for the vacancy team"
      ],
      image: "/assets/images/recruiter-platform.webp",
      alt: "Career Unified recruiter workspace showing applications and a hiring pipeline"
    },
    pipeline: {
      headline: "Keep every candidate moving through a visible pipeline",
      body: "Open a job-specific workspace and move applications from submitted to shortlist, interview, offer, hired, or closed without losing the context behind the decision.",
      bullets: [
        "Six clear application stages for each vacancy",
        "Status changes reflected in the candidate's application view",
        "Private notes remain attached to the application"
      ],
      image: "/assets/images/recruiter-platform.webp",
      alt: "Career Unified hiring pipeline with candidates organised by stage"
    },
    analytics: {
      headline: "See which vacancies and applications need attention",
      body: "Use recruiter inbox counts and vacancy-level activity to understand where applications are waiting, which interviews are active, and what your team should open next.",
      bullets: [
        "Application and interview activity at a glance",
        "Vacancy-level totals and progress signals",
        "A focused view of work that needs recruiter action"
      ],
      image: "/assets/images/recruiter-analytics-laptop.jpg",
      alt: "Person viewing an analytics dashboard on a laptop"
    },
    screening: {
      headline: "Ask the questions that matter for this specific role",
      body: "Add concise screening questions to Direct Apply vacancies and mark essential criteria so reviewers can prioritise evidence without silently auto-rejecting applicants.",
      bullets: [
        "Add up to eight job-specific questions",
        "Use reusable question templates for common checks",
        "Keep recruiter judgement at the centre of every decision"
      ],
      image: "/assets/images/recruiter-team.webp",
      alt: "Recruiters discussing candidate screening evidence"
    },
    collaboration: {
      headline: "Bring the right people into every hiring decision",
      body: "Invite teammates or trusted external recruiters to collaborate in one workspace. Everyone can review the same candidate evidence, add private notes, update stages, and keep follow-up moving without losing context across separate tools.",
      bullets: [
        "Invite team members and external recruiters in a few clicks",
        "Private notes and shared vacancy stages keep everyone aligned",
        "Give collaborators a clear role in the process while you stay in control"
      ],
      image: "/assets/images/recruiter-collaboration-pexels.jpg",
      alt: "Team members collaborating during a meeting around a table"
    },
    integrations: {
      headline: "Connect the tools your team already uses",
      body: "Bring email, calendars, assessments, background checks, and HR systems into one connected recruitment workflow. Spend less time switching between platforms and more time moving the right candidates forward.",
      bullets: [
        "Connect Gmail and Outlook for recruiter communication",
        "Sync calendars, assessments, and candidate screening tools",
        "Add HRIS and payroll connections as your organisation grows"
      ],
      image: "/assets/images/recruiter-platform.webp",
      alt: "Connected recruitment tools supporting a hiring team"
    }
  };

  const collaborationImageCache = new Image();
  collaborationImageCache.src = featureContent.collaboration.image;

  const nav = document.querySelector("[data-recruiter-nav]");
  const mobileToggle = document.querySelector(".hf-nav__toggle");
  const mobileNav = document.getElementById("recruiterMobileNav");
  const dropdownItems = Array.from(document.querySelectorAll(".hf-nav__item"));

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileNav) return;
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    mobileToggle.innerHTML = open
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    mobileNav.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }

  function closeDropdowns(except) {
    dropdownItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove("is-open");
      item.querySelector(".hf-nav__trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  mobileToggle?.addEventListener("click", () => {
    setMobileMenu(mobileToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".hf-nav__trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = !item.classList.contains("is-open");
      closeDropdowns(item);
      item.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
    });

    item.addEventListener("mouseenter", () => {
      if (!window.matchMedia("(min-width: 1121px)").matches) return;
      closeDropdowns(item);
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    });

    item.addEventListener("mouseleave", () => {
      if (!window.matchMedia("(min-width: 1121px)").matches) return;
      item.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", () => closeDropdowns());
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeDropdowns();
    setMobileMenu(false);
  });

  window.addEventListener("scroll", () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 20);
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1120 && mobileToggle?.getAttribute("aria-expanded") === "true") {
      setMobileMenu(false);
    }
  });

  const tabButtons = Array.from(document.querySelectorAll("[data-feature-tab]"));
  const panel = document.getElementById("recruiterFeaturePanel");
  const headline = panel?.querySelector("[data-feature-headline]");
  const body = panel?.querySelector("[data-feature-body]");
  const bulletList = panel?.querySelector("[data-feature-bullets]");
  const featureImage = panel?.querySelector("[data-feature-image]");
  const featureLogoGrid = panel?.querySelector("[data-feature-logo-grid]");
  const featureVisual = panel?.querySelector("[data-feature-visual]");

  function selectFeature(key, track) {
    const content = featureContent[key];
    if (!content || !panel || !headline || !body || !bulletList || !featureImage) return;

    tabButtons.forEach((button) => {
      const selected = button.dataset.featureTab === key;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected) panel.setAttribute("aria-labelledby", button.id);
    });

    headline.textContent = content.headline;
    body.textContent = content.body;
    bulletList.replaceChildren(...content.bullets.map((text) => {
      const item = document.createElement("li");
      const icon = document.createElement("span");
      icon.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
      item.append(icon, document.createTextNode(text));
      return item;
    }));

    const isIntegrations = key === "integrations";
    featureVisual?.classList.toggle("is-integrations", isIntegrations);
    featureImage.hidden = isIntegrations;
    if (featureLogoGrid) featureLogoGrid.hidden = !isIntegrations;
    featureImage.classList.remove("is-changing");
    featureImage.src = content.image;
    featureImage.alt = content.alt;

    if (track && typeof window.gtag === "function") {
      window.gtag("event", "recruiter_feature_tab", { feature_name: key });
    }
    if (track) window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${key}`);
  }

  tabButtons.forEach((button, index) => {
    button.id = button.id || `recruiterFeatureTab-${button.dataset.featureTab}`;
    button.tabIndex = index === 0 ? 0 : -1;
    button.addEventListener("click", () => selectFeature(button.dataset.featureTab, true));
    button.addEventListener("keydown", (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = tabButtons[(index + direction + tabButtons.length) % tabButtons.length];
      next.focus();
      selectFeature(next.dataset.featureTab, true);
    });
  });

  if (tabButtons[0]) panel?.setAttribute("aria-labelledby", tabButtons[0].id);

  function selectFeatureFromHash() {
    const key = window.location.hash.slice(1);
    if (tabButtons.some((button) => button.dataset.featureTab === key)) selectFeature(key, false);
  }

  selectFeatureFromHash();
  window.addEventListener("hashchange", selectFeatureFromHash);

  const pricingBilling = document.querySelector("[data-pricing-billing]");
  if (pricingBilling) {
    const billingOptions = Array.from(pricingBilling.querySelectorAll("[data-billing-option]"));
    const planPrices = Array.from(document.querySelectorAll("[data-plan-price]"));
    const countryStorageKey = "cu-pricing-country";
    const rateStorageKey = "cu-pricing-zar-usd-rate";
    const cacheLifetime = 24 * 60 * 60 * 1000;
    const fallbackUsdRate = 1 / 18;

    const readCache = (key) => {
      try {
        const value = JSON.parse(window.localStorage.getItem(key) || "null");
        return value && Date.now() - value.savedAt < cacheLifetime ? value : null;
      } catch {
        return null;
      }
    };

    const saveCache = (key, value) => {
      try {
        window.localStorage.setItem(key, JSON.stringify({ ...value, savedAt: Date.now() }));
      } catch {
        // Continue using the current page's location and rate if storage is unavailable.
      }
    };

    const getLocalCountryHint = () => {
      const languageHints = [navigator.language, ...(navigator.languages || [])]
        .filter(Boolean)
        .map((language) => language.toLowerCase());
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return languageHints.some((language) => language.endsWith("-za")) || timezone === "Africa/Johannesburg"
        ? "ZA"
        : "US";
    };

    const cachedCountry = readCache(countryStorageKey);
    const cachedRate = readCache(rateStorageKey);
    let countryCode = cachedCountry?.country || getLocalCountryHint();
    let usdRate = Number(cachedRate?.rate) > 0 ? Number(cachedRate.rate) : fallbackUsdRate;

    const formatPrice = (zarAmount, currency, rate) => {
      const amount = currency === "USD" ? zarAmount * rate : zarAmount;
      const decimals = currency === "USD" || !Number.isInteger(amount) ? 2 : 0;
      const formattedAmount = new Intl.NumberFormat(currency === "USD" ? "en-US" : "en-ZA", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: 2
      }).format(amount);
      return `${currency === "USD" ? "$" : "R"}${formattedAmount}`;
    };

    const updatePlanBilling = (period) => {
      const isYearly = period === "yearly";
      const currency = countryCode === "ZA" ? "ZAR" : "USD";
      pricingBilling.dataset.billingPeriod = isYearly ? "yearly" : "monthly";

      billingOptions.forEach((option) => {
        option.dataset.active = String(option.dataset.billingOption === pricingBilling.dataset.billingPeriod);
      });

      planPrices.forEach((price) => {
        const amount = price.querySelector("[data-price-amount]");
        const pricePeriod = price.querySelector("[data-price-period]");
        const billingNote = price.parentElement.querySelector("[data-yearly-billing-note]");
        const zarAmount = Number(isYearly ? price.dataset.yearlyAmount : price.dataset.monthlyAmount);
        if (amount) amount.textContent = formatPrice(zarAmount, currency, usdRate);
        if (pricePeriod) pricePeriod.textContent = isYearly ? price.dataset.yearlyPeriod : price.dataset.monthlyPeriod;
        if (billingNote) {
          billingNote.hidden = !isYearly;
          if (isYearly) {
            const yearlyMonthly = Number(price.dataset.yearlyMonthly);
            billingNote.textContent = `Equivalent to ${formatPrice(yearlyMonthly, currency, usdRate)} per month · save 10%`;
          }
        }
      });
    };

    const requestJson = async (url) => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 2500);
      try {
        const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error("Pricing location or currency request failed.");
        return await response.json();
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    const refreshPricingCurrency = async () => {
      if (!cachedCountry) {
        try {
          const location = await requestJson("https://get.geojs.io/v1/ip/country.json");
          if (typeof location.country === "string" && /^[A-Z]{2}$/.test(location.country)) {
            countryCode = location.country;
            saveCache(countryStorageKey, { country: countryCode });
          }
        } catch {
          // Keep the browser locale hint when country lookup is unavailable.
        }
      }

      if (countryCode !== "ZA") {
        try {
          const cached = readCache(rateStorageKey);
          if (cached && Number(cached.rate) > 0) {
            usdRate = Number(cached.rate);
          } else {
            const exchangeRate = await requestJson("https://api.frankfurter.dev/v2/rate/zar/usd");
            if (Number(exchangeRate.rate) > 0) {
              usdRate = Number(exchangeRate.rate);
              saveCache(rateStorageKey, { rate: usdRate, date: exchangeRate.date });
            }
          }
        } catch {
          // Keep the cached or fallback rate so overseas visitors still see dollar prices.
        }
      }

      updatePlanBilling(pricingBilling.dataset.billingPeriod);
    };

    pricingBilling.addEventListener("change", (event) => {
      if (event.target.matches('input[name="recruiterBillingPeriod"]')) {
        updatePlanBilling(event.target.value);
      }
    });

    updatePlanBilling(pricingBilling.querySelector('input[name="recruiterBillingPeriod"]:checked')?.value || "monthly");
    refreshPricingCurrency();
  }

  const recruiterGallery = document.querySelector("[data-recruiter-gallery]");
  if (recruiterGallery) {
    const gallerySlides = Array.from(recruiterGallery.querySelectorAll(".hf-hero__gallery-slide"));
    const galleryControls = Array.from(document.querySelectorAll("[data-gallery-direction]"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (gallerySlides.length > 1) {
      const markLoopClone = (slide) => {
        slide.setAttribute("aria-hidden", "true");
        slide.setAttribute("inert", "");
      };
      const leadingClone = gallerySlides[gallerySlides.length - 1].cloneNode(true);
      const trailingClone = gallerySlides[0].cloneNode(true);
      markLoopClone(leadingClone);
      markLoopClone(trailingClone);
      recruiterGallery.prepend(leadingClone);
      recruiterGallery.append(trailingClone);
    }

    const loopSlides = Array.from(recruiterGallery.querySelectorAll(".hf-hero__gallery-slide"));

    const centeredScrollPosition = (slide) => {
      const galleryRect = recruiterGallery.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      return recruiterGallery.scrollLeft
        + (slideRect.left - galleryRect.left)
        - ((recruiterGallery.clientWidth - slide.clientWidth) / 2);
    };

    const currentGalleryIndex = () => {
      let closestIndex = 0;
      let closestDistance = Infinity;
      loopSlides.forEach((slide, index) => {
        const distance = Math.abs(centeredScrollPosition(slide) - recruiterGallery.scrollLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      return closestIndex;
    };

    const showGallerySlide = (index, behavior) => {
      const slide = loopSlides[index];
      if (!slide) return;
      recruiterGallery.scrollTo({ left: centeredScrollPosition(slide), behavior });
    };

    let galleryIsVisible = false;
    let galleryIsPositioned = gallerySlides.length <= 1;
    let galleryPlaybackReady = false;
    const galleryVideos = loopSlides.map((slide) => slide.querySelector("video")).filter(Boolean);

    const syncGalleryVideo = () => {
      if (!galleryIsPositioned) return;

      const activeSlide = loopSlides[currentGalleryIndex()];
      const activeVideo = activeSlide?.querySelector("video") || null;
      galleryVideos.forEach((video) => {
        if (video !== activeVideo || document.hidden || !galleryIsVisible || prefersReducedMotion.matches || !galleryPlaybackReady) {
          video.pause();
        }
      });

      if (!activeVideo || document.hidden || !galleryIsVisible || prefersReducedMotion.matches || !galleryPlaybackReady) return;

      if (!activeVideo.hasAttribute("src") && activeVideo.dataset.src) {
        activeVideo.setAttribute("src", activeVideo.dataset.src);
        activeVideo.load();
      }
      activeVideo.play().catch(() => {});
    };

    if ("IntersectionObserver" in window) {
      const galleryVisibilityObserver = new IntersectionObserver((entries) => {
        galleryIsVisible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15);
        syncGalleryVideo();
      }, { threshold: [0, 0.15] });
      galleryVisibilityObserver.observe(recruiterGallery);
    } else {
      galleryIsVisible = true;
    }

    const enableGalleryPlaybackWhenIdle = () => {
      const enablePlayback = () => {
        galleryPlaybackReady = true;
        syncGalleryVideo();
      };
      if ("requestIdleCallback" in window) window.requestIdleCallback(enablePlayback, { timeout: 1800 });
      else window.setTimeout(enablePlayback, 900);
    };

    if (document.readyState === "complete") enableGalleryPlaybackWhenIdle();
    else window.addEventListener("load", enableGalleryPlaybackWhenIdle, { once: true });

    document.addEventListener("visibilitychange", syncGalleryVideo);
    prefersReducedMotion.addEventListener?.("change", syncGalleryVideo);

    if (gallerySlides.length > 1) {
      let settleTimer;
      let isLoopJump = false;

      const jumpToSlide = (index) => {
        const slide = loopSlides[index];
        if (!slide) return;
        isLoopJump = true;
        recruiterGallery.style.scrollBehavior = "auto";
        recruiterGallery.scrollLeft = centeredScrollPosition(slide);
        window.requestAnimationFrame(() => {
          recruiterGallery.style.removeProperty("scroll-behavior");
          isLoopJump = false;
        });
      };

      const wrapAtClone = () => {
        const index = currentGalleryIndex();
        if (index === 0) jumpToSlide(loopSlides.length - 2);
        else if (index === loopSlides.length - 1) jumpToSlide(1);
      };

      window.requestAnimationFrame(() => {
        const enterpriseSlide = gallerySlides.find((slide) => slide.classList.contains("hf-hero__gallery-slide--enterprise-video"));
        const initialSlide = enterpriseSlide || gallerySlides[0];
        jumpToSlide(loopSlides.indexOf(initialSlide));
        window.requestAnimationFrame(() => {
          galleryIsPositioned = true;
          syncGalleryVideo();
        });
      });

      recruiterGallery.addEventListener("scroll", () => {
        if (isLoopJump) return;
        galleryVideos.forEach((video) => video.pause());
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          wrapAtClone();
          syncGalleryVideo();
        }, 160);
      }, { passive: true });

      galleryControls.forEach((control) => {
        control.addEventListener("click", () => {
          const direction = Number(control.dataset.galleryDirection) || 1;
          const nextIndex = currentGalleryIndex() + direction;
          showGallerySlide(nextIndex, prefersReducedMotion.matches ? "auto" : "smooth");
        });
      });

      recruiterGallery.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = currentGalleryIndex() + direction;
        showGallerySlide(nextIndex, prefersReducedMotion.matches ? "auto" : "smooth");
      });
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-cro-event]");
    if (!target || typeof window.gtag !== "function") return;
    window.gtag("event", target.dataset.croEvent, {
      page_location: window.location.href,
      link_url: target.href || ""
    });
  });
})();
