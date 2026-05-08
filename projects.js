/* ============================================================
   projects.js — Filter & Modal
   ============================================================ */

(function () {
  "use strict";

  /* ── Filter ────────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(
    ".project-card[data-category]",
  );

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      projectCards.forEach((card) => {
        if (cat === "all" || card.dataset.category.includes(cat)) {
          card.classList.remove("hidden");
          card.style.animation = "fadeSlideUp 0.4s ease forwards";
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* ── Modal ─────────────────────────────────────────────── */
  const overlay = document.getElementById("project-modal");
  const modalBody = overlay?.querySelector(".modal-body");
  const modalTitle = overlay?.querySelector(".modal-title");
  const closeBtn = overlay?.querySelector(".modal-close");

  function openModal(data) {
    if (!overlay || !modalBody) return;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <div class="modal-img"><i class="fas fa-desktop"></i></div>
      <p class="modal-desc">${data.desc}</p>
      <div class="modal-detail-row">
        <div class="modal-detail">
          <div class="modal-detail-label">Role</div>
          <div class="modal-detail-value">${data.role}</div>
        </div>
        <div class="modal-detail">
          <div class="modal-detail-label">Year</div>
          <div class="modal-detail-value">${data.year}</div>
        </div>
      </div>
      <div class="modal-detail-label" style="margin-bottom:10px">Tech Stack</div>
      <div class="modal-tech-stack">${data.tools.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    `;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  }

  closeBtn?.addEventListener("click", closeModal);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".project-card");
      openModal({
        title: card.dataset.title || "",
        desc: card.dataset.desc || "",
        role: card.dataset.role || "",
        year: card.dataset.year || "",
        tools: (card.dataset.tools || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
    });
  });
})();
