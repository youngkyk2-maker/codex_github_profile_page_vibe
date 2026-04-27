(() => {
  const form = document.querySelector("#contact-form");
  const statusText = document.querySelector("#form-status");
  const submitButton = document.querySelector("#submit-button");

  if (!form || !statusText || !submitButton) {
    return;
  }

  const config = window.PORTFOLIO_CONFIG || {};
  const formId = String(config.FORMSPREE_FORM_ID || "").trim();
  const isPlaceholder = !formId || formId === "YOUR_FORMSPREE_FORM_ID";

  const setStatus = (message, type = "idle") => {
    statusText.textContent = message;
    statusText.classList.remove("success", "error");
    if (type === "success") {
      statusText.classList.add("success");
    }
    if (type === "error") {
      statusText.classList.add("error");
    }
  };

  if (isPlaceholder) {
    submitButton.disabled = true;
    setStatus("Formspree ID를 설정하면 문의 폼이 활성화됩니다.", "error");
    return;
  }

  form.action = `https://formspree.io/f/${encodeURIComponent(formId)}`;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("필수 항목을 확인해 주세요.", "error");
      return;
    }

    const formData = new FormData(form);
    const honeypotValue = String(formData.get("_gotcha") || "").trim();
    if (honeypotValue.length > 0) {
      setStatus("요청을 처리할 수 없습니다.", "error");
      return;
    }

    submitButton.disabled = true;
    setStatus("메시지를 전송하고 있습니다...");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        form.reset();
        setStatus("문의가 정상적으로 전송되었습니다. 감사합니다.", "success");
        return;
      }

      let errorMessage = "전송 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      try {
        const result = await response.json();
        if (result && Array.isArray(result.errors) && result.errors.length > 0) {
          errorMessage = result.errors.map((item) => item.message).join(" ");
        }
      } catch (_jsonError) {
        // JSON이 아닌 응답이면 기본 메시지를 유지합니다.
      }

      setStatus(errorMessage, "error");
    } catch (_networkError) {
      setStatus("네트워크 오류가 발생했습니다. 연결 상태를 확인해 주세요.", "error");
    } finally {
      submitButton.disabled = false;
    }
  });
})();
