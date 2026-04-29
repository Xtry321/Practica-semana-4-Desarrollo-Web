/* ============================================================
   forms.js
   PASO 5 — Validación UI del formulario
   Usa la API de validación nativa de Bootstrap 5
   (was-validated, checkValidity) + accesibilidad:
   foco automático en el primer campo inválido.
   ============================================================ */

(function initFormValidation() {
    const form = document.getElementById("idsForm");
    const submitBtn = document.getElementById("submitBtn");
    const successMsg = document.getElementById("successMsg");
    const nodeNotes = document.getElementById("nodeNotes");
    const charCount = document.getElementById("charCount");

    if (!form) return;

    /* ── Envío del formulario ──────────────────────────────── */
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Activar estilos de validación Bootstrap (is-invalid / is-valid)
        form.classList.add("was-validated");

        if (form.checkValidity()) {
            // ✓ Formulario válido → mostrar mensaje de éxito
            successMsg.hidden = false;
            successMsg.scrollIntoView({ behavior: "smooth", block: "center" });
            submitBtn.disabled = true;

            // Anunciar el éxito a lectores de pantalla (aria-live="polite")
            successMsg
                .querySelector('[role="alert"]')
                ?.setAttribute("aria-live", "polite");
        } else {
            // ✗ Enfocar el primer campo inválido para accesibilidad
            const firstInvalid = form.querySelector(":invalid:not(fieldset)");
            if (firstInvalid) firstInvalid.focus();
        }
    });

    /* ── Reset del formulario ───────────────────────────────── */
    form.addEventListener("reset", function () {
        form.classList.remove("was-validated");
        successMsg.hidden = true;
        submitBtn.disabled = false;
        if (charCount) charCount.textContent = "0";
    });

    /* ── Contador de caracteres (textarea) ─────────────────── */
    if (nodeNotes && charCount) {
        nodeNotes.addEventListener("input", () => {
            charCount.textContent = nodeNotes.value.length;
        });
    }

    /* ── Validación en tiempo real (peer — estilo Tailwind) ─── */
    // Agrega/remueve is-valid / is-invalid al salir de cada campo
    form.querySelectorAll(".form-control, .form-select").forEach((field) => {
        field.addEventListener("blur", function () {
            if (!form.classList.contains("was-validated")) return;
            if (this.checkValidity()) {
                this.classList.add("is-valid");
                this.classList.remove("is-invalid");
            } else {
                this.classList.add("is-invalid");
                this.classList.remove("is-valid");
            }
        });
    });
})();
