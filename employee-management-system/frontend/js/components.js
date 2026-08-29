/**
 * Shared Frontend UI Components & Layout Utilities
 */

document.addEventListener("DOMContentLoaded", () => {
    initLayout();
});

function initLayout() {
    // Highlight Active Sidebar Link
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPath || (currentPath === "" && href === "index.html")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Mobile Sidebar Toggle
    const toggleBtn = document.querySelector(".sidebar-toggle");
    const sidebar = document.querySelector(".sidebar");
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    // Modal Close Buttons Handler
    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const modal = e.target.closest(".modal-overlay");
            if (modal) closeModal(modal.id);
        });
    });

    // Close modal on background click
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                closeModal(overlay.id);
            }
        });
    });
}

// Modal Helpers
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
}

// Global Toast Notification Helper
function showToast(message, type = "success") {
    let container = document.querySelector(".toast-container");
    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    if (type === "danger") {
        icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    } else if (type === "warning") {
        icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    }

    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        toast.style.transition = "all 0.25s ease";
        setTimeout(() => toast.remove(), 250);
    }, 3500);
}

// Confirmation Dialog Helper
function showConfirmDialog(title, message, onConfirm) {
    let dialog = document.getElementById("globalConfirmModal");
    if (!dialog) {
        dialog = document.createElement("div");
        dialog.id = "globalConfirmModal";
        dialog.className = "modal-overlay";
        dialog.innerHTML = `
            <div class="modal-dialog" style="max-width: 420px;">
                <div class="modal-header">
                    <h3 class="modal-title" id="confirmModalTitle">Confirm Action</h3>
                    <button class="modal-close" onclick="closeModal('globalConfirmModal')">&times;</button>
                </div>
                <div class="modal-body">
                    <p id="confirmModalMessage" style="color: var(--text-muted); font-size: 0.9375rem;"></p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeModal('globalConfirmModal')">Cancel</button>
                    <button class="btn btn-danger" id="confirmModalBtn">Confirm</button>
                </div>
            </div>
        `;
        document.body.appendChild(dialog);
    }

    document.getElementById("confirmModalTitle").textContent = title;
    document.getElementById("confirmModalMessage").textContent = message;
    
    const confirmBtn = document.getElementById("confirmModalBtn");
    const newBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newBtn, confirmBtn);

    newBtn.addEventListener("click", () => {
        closeModal("globalConfirmModal");
        onConfirm();
    });

    openModal("globalConfirmModal");
}
