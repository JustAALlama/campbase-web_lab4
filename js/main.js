document.addEventListener("DOMContentLoaded", () => {
  const THEME_KEY = "campbase_theme";
  const LAST_NAME_KEY = "campbase_last_user_name";

  // 1. Тема (light / dark) + LocalStorage
  const themeBtn = document.createElement("button");
  themeBtn.type = "button";
  themeBtn.id = "theme-toggle-btn";
  themeBtn.className = "btn btn-secondary";
  themeBtn.style.padding = "7px 12px";
  themeBtn.style.fontSize = "0.88rem";

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    themeBtn.textContent = isDark ? "Світла тема" : "Темна тема";
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (_) {
      // Ігноруємо обмеження сховища
    }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || "light";
  } catch (_) {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
    applyTheme(nextTheme);
  });

  // 2. Шапка, бургер-меню та спадне меню «Інформація»
  const header = document.querySelector(".site-header");
  const headerInner = document.querySelector(".header-inner");
  const headerActions = document.querySelector(".header-actions");

  if (headerActions) {
    headerActions.appendChild(themeBtn);
  }

  if (header && headerInner) {
    const burgerBtn = document.createElement("button");
    burgerBtn.type = "button";
    burgerBtn.className = "burger-btn";
    burgerBtn.setAttribute("aria-label", "Відкрити або закрити меню");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.innerHTML = "<span></span><span></span><span></span>";

    headerInner.appendChild(burgerBtn);

    burgerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = header.classList.toggle("nav-open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) {
        header.classList.remove("nav-open");
        burgerBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const navLinks = document.querySelectorAll(".nav-list a, .dropdown-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => link.classList.add("nav-js-hover"));
    link.addEventListener("mouseleave", () => link.classList.remove("nav-js-hover"));
  });

  const dropdown = document.querySelector(".dropdown");
  const toggleBtn = document.querySelector(".dropdown-toggle");

  if (dropdown && toggleBtn) {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        if (header) {
          header.classList.remove("nav-open");
        }
      }
    });
  }

  // 3. Зміна розміру шрифту клавішами ArrowUp / ArrowDown
  let currentFontSize = 16;
  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement?.tagName.toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (event.key === "ArrowUp") {
      event.preventDefault();
      currentFontSize = Math.min(22, currentFontSize + 1);
      document.body.style.fontSize = `${currentFontSize}px`;
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      currentFontSize = Math.max(13, currentFontSize - 1);
      document.body.style.fontSize = `${currentFontSize}px`;
    }
  });

  // 4. DOM-маніпуляції: картки та примітка в кінці <main>
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    if (index % 2 === 1) {
      card.style.borderTopColor = "#f97316";
    }
  });

  const mainEl = document.querySelector("main");
  if (mainEl) {
    const shortcutNote = document.createElement("p");
    shortcutNote.className = "container";
    shortcutNote.style.paddingBottom = "24px";
    shortcutNote.style.color = "var(--text-muted)";
    shortcutNote.style.fontSize = "0.9rem";
    shortcutNote.textContent =
      "Підказка CampBase: натискайте ArrowUp / ArrowDown для зміни розміру шрифту або перемикайте тему у верхньому меню.";
    mainEl.appendChild(shortcutNote);
  }

  // 5. Незалежний акордеон «Показати більше» для кожної картки
  const accordionNotes = [
    "Батьки бачать поточний статус заявки, оплати та розклад дня дитини в обраному таборі.",
    "Адміністрація керує змінами, загонами та розселенням у єдиному інтерфейсі без хаосу в чатах.",
    "Вожаті отримують розклад змін і збірок, а також можуть пропонувати власні активності.",
    "Усі табори-партнери дотримуються базових стандартів безпеки та контролю якості CampBase."
  ];

  cards.forEach((card, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "card-accordion-wrap";

    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "btn btn-secondary card-more-btn";
    moreBtn.textContent = "Показати більше";

    const panel = document.createElement("div");
    panel.className = "accordion-panel";
    panel.hidden = true;
    panel.textContent = accordionNotes[idx % accordionNotes.length];

    moreBtn.addEventListener("click", () => {
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      moreBtn.textContent = willOpen ? "Приховати" : "Показати більше";
    });

    wrap.appendChild(moreBtn);
    wrap.appendChild(panel);
    card.appendChild(wrap);
  });

  // 6. Поточна дата у футері
  const footerInner = document.querySelector(".footer-inner");
  if (footerInner) {
    const dateBadge = document.createElement("span");
    const formattedDate = new Date().toLocaleDateString("uk-UA", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    dateBadge.textContent = `Актуальна дата: ${formattedDate}`;
    footerInner.appendChild(dateBadge);
  }

  // 7. Динамічні поля ролей на application.html
  const roleSelect = document.getElementById("user-role");
  const roleBlocks = document.querySelectorAll("[data-role-block]");

  function updateRoleFields() {
    if (!roleSelect || !roleBlocks.length) return;
    const selectedRole = roleSelect.value;

    roleBlocks.forEach((block) => {
      const isMatch = block.getAttribute("data-role-block") === selectedRole;
      block.hidden = !isMatch;

      const inputs = block.querySelectorAll("input, select, textarea");
      inputs.forEach((field) => {
        if (field.hasAttribute("data-required-when-visible")) {
          field.required = isMatch;
        }
      });
    });
  }

  if (roleSelect) {
    updateRoleFields();
    roleSelect.addEventListener("change", updateRoleFields);
  }

  // 8. Кастомна клієнтська валідація форм + LocalStorage
  function ensureErrorElement(input) {
    let errorEl = input.parentElement?.querySelector(".error-text");
    if (!errorEl) {
      errorEl = document.createElement("div");
      errorEl.className = "error-text";
      input.parentElement?.appendChild(errorEl);
    }
    return errorEl;
  }

  function setFieldError(input, message) {
    const errorEl = ensureErrorElement(input);
    if (message) {
      input.classList.add("field-invalid");
      errorEl.textContent = message;
      errorEl.classList.add("is-visible");
      return false;
    }
    input.classList.remove("field-invalid");
    errorEl.textContent = "";
    errorEl.classList.remove("is-visible");
    return true;
  }

  function validateField(input) {
    if (input.closest("[hidden]")) {
      return setFieldError(input, "");
    }

    const val = input.value.trim();
    const id = input.id;
    const nameAttr = input.name;

    if (id === "user-name" || id === "contact-name" || nameAttr === "name") {
      if (val.length < 3) {
        return setFieldError(input, "Введіть ім’я (мінімум 3 символи).");
      }
    }

    if (input.type === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(val)) {
        return setFieldError(input, "Введіть коректну електронну адресу (наприклад, name@example.com).");
      }
    }

    if (id === "contact-message" || nameAttr === "message" || id === "counselor-skills") {
      if (val.length < 10) {
        return setFieldError(input, "Текст має містити щонайменше 10 символів.");
      }
    }

    if (input.required && !val) {
      return setFieldError(input, "Це поле обов’язкове для заповнення.");
    }

    return setFieldError(input, "");
  }

  const forms = document.querySelectorAll("form.form-box");
  forms.forEach((form) => {
    const fields = Array.from(form.querySelectorAll("input, select, textarea"));

    try {
      const savedName = localStorage.getItem(LAST_NAME_KEY);
      const nameField = form.querySelector("#user-name, #contact-name");
      if (savedName && nameField && !nameField.value) {
        nameField.value = savedName;
      }
    } catch (_) {
      // Ігноруємо помилки localStorage
    }

    fields.forEach((field) => {
      ensureErrorElement(field);
      field.addEventListener("input", () => validateField(field));
      field.addEventListener("change", () => validateField(field));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = fields.map((field) => validateField(field));
      const isValid = results.every(Boolean);

      let resultBox = form.querySelector(".form-result-box");
      if (!resultBox) {
        resultBox = document.createElement("div");
        resultBox.className = "form-result-box";
        form.appendChild(resultBox);
      }

      if (!isValid) {
        resultBox.textContent = "Перевірте підсвічені поля — деякі дані введено некоректно.";
        return;
      }

      const collected = {};
      fields.forEach((field) => {
        if (!field.closest("[hidden]") && field.name) {
          collected[field.name] = field.value.trim();
        }
      });

      const submittedName = collected.full_name || collected.name || "";
      if (submittedName) {
        try {
          localStorage.setItem(LAST_NAME_KEY, submittedName);
        } catch (_) {
          // Ігноруємо помилки localStorage
        }
      }

      console.log("CampBase форма успішно валідована:", collected);

      resultBox.textContent =
        "Форма успішно надіслана!" +
        (submittedName ? ` Ім’я «${submittedName}» збережено у LocalStorage.` : "");

      form.reset();
      updateRoleFields();
      fields.forEach((field) => setFieldError(field, ""));
    });
  });
});