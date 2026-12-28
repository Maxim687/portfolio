function initForm(options = {}) {
  const defaults = {
    formSelector: ".contact-form",
    containerSelector: ".card",
    closeSelector: "[data-form-close]",
    endpoint: "server.php",
    showLoader: true,
    loaderText: "Sending...",
    loaderClass: "form-loader",
    successContent: null,
    errorContent: null,
    resultTimeout: 4000,
    resetOnSuccess: true,
    resetOnError: false,
    fadeMs: 250, // тривалість анімації
    onSuccess: null,
    onError: null,
    onFinally: null,
  };

  const config = { ...defaults, ...options };

  const form = document.querySelector(config.formSelector);
  const container = document.querySelector(config.containerSelector);

  if (!form || !container) {
    console.warn("Form: form or container not found");
    return null;
  }

  // Обгортка оригінального контенту
  const originalWrapper = document.createElement("div");
  originalWrapper.className = "form-original fade";

  while (container.firstChild) {
    originalWrapper.appendChild(container.firstChild);
  }
  container.appendChild(originalWrapper);

  // Блок результату
  const resultWrapper = document.createElement("div");
  resultWrapper.className = "form-result-wrapper fade";
  resultWrapper.hidden = true;
  container.appendChild(resultWrapper);

  let timerId = null;

  // ===== Анімація =====
  function hide(element, afterHide) {
    element.classList.add("is-hiding");

    setTimeout(() => {
      element.hidden = true;
      if (typeof afterHide === "function") afterHide();
    }, config.fadeMs);
  }

  function show(element) {
    element.hidden = false;
    element.classList.add("is-hiding");

    // Невелика затримка, щоб браузер встиг застосувати початковий стан
    setTimeout(() => {
      element.classList.remove("is-hiding");
    }, 20);
  }

  // ===== Логіка форми =====
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let loader = null;

    if (config.showLoader) {
      loader = document.createElement("div");
      loader.className = config.loaderClass;
      loader.textContent = config.loaderText;
      form.append(loader);
    }

    const formData = new FormData(form);

    fetch(config.endpoint, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Network or server error");
        return response.json();
      })
      .then((data) => {
        if (config.resetOnSuccess) form.reset();
        showResult(config.successContent, data);
        if (typeof config.onSuccess === "function") config.onSuccess(data);
      })
      .catch((err) => {
        if (config.resetOnError) form.reset();
        showResult(config.errorContent, err);
        if (typeof config.onError === "function") config.onError(err);
      })
      .finally(() => {
        if (loader) loader.remove();
        if (typeof config.onFinally === "function") config.onFinally();
      });
  });

  function showResult(content, payload) {
    resultWrapper.innerHTML = "";

    if (typeof content === "function") {
      const result = content(payload);
      if (typeof result === "string") {
        resultWrapper.innerHTML = result;
      } else if (result instanceof HTMLElement) {
        resultWrapper.append(result);
      }
    } else if (typeof content === "string") {
      resultWrapper.innerHTML = content;
    }

    // Плавно ховаємо форму → показуємо результат
    hide(originalWrapper, () => {
      show(resultWrapper);
    });

    // Закриття по хрестику
    const closeBtn = resultWrapper.querySelector(config.closeSelector);
    if (closeBtn) {
      closeBtn.addEventListener("click", restore, { once: true });
    }

    // Автоматичне повернення
    clearTimeout(timerId);
    timerId = setTimeout(restore, config.resultTimeout);
  }

  function restore() {
    clearTimeout(timerId);

    hide(resultWrapper, () => {
      resultWrapper.innerHTML = "";
      show(originalWrapper);
    });
  }

  return {
    showResult,
    restore,
  };
}

export default initForm;
