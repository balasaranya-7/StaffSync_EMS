/**
 * Settings Page Form Handler
 */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("settingsForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("System settings saved successfully.");
        });
    }
});
