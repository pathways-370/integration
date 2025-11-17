import { APP_STATE, MAX_THEMES, loadState, saveState, resetAppState } from './global-state.js';
import { navigateToPage } from './nav.js';

/* ===== WELCOME PAGE ===== */
function initWelcomePage() {
    const locationInput = document.getElementById('location');
    const walkLengthInput = document.getElementById('walkLength');
    const descriptionTextarea = document.getElementById('description');
    const customThemeInput = document.getElementById('customTheme');
    const customThemeCheckbox = document.getElementById('customThemeCheckbox');
    const themeCheckboxes = document.querySelectorAll('.theme-checkbox');
    const resetBtn = document.getElementById('resetBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!locationInput) return;

    // Load saved data
    loadState();
    locationInput.value = APP_STATE.welcomeData.location || '';
    walkLengthInput.value = APP_STATE.welcomeData.walkLength || '';
    descriptionTextarea.value = APP_STATE.welcomeData.description || '';
    customThemeInput.value = APP_STATE.welcomeData.customTheme || '';

    // Restore theme selections
    themeCheckboxes.forEach(checkbox => {
        checkbox.checked = APP_STATE.welcomeData.themes.includes(checkbox.value);
    });

    if (APP_STATE.welcomeData.customTheme) {
        customThemeCheckbox.checked = true;
    }

    updateThemeCheckboxStates();

    // Event listeners for theme checkboxes
    themeCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const value = e.target.value;
            if (e.target.checked) {
                if (!APP_STATE.welcomeData.themes.includes(value) &&
                    APP_STATE.welcomeData.themes.length < MAX_THEMES) {
                    APP_STATE.welcomeData.themes.push(value);
                } else if (APP_STATE.welcomeData.themes.includes(value)) {
                    e.target.checked = true;
                } else {
                    e.target.checked = false;
                }
            } else {
                APP_STATE.welcomeData.themes =
                    APP_STATE.welcomeData.themes.filter(t => t !== value);
            }
            updateThemeCheckboxStates();
            saveState();
        });
    });

    // Custom theme checkbox
    customThemeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            customThemeInput.focus();
        } else {
            customThemeInput.value = '';
            APP_STATE.welcomeData.customTheme = '';
        }
        saveState();
    });

    // Custom theme input
    customThemeInput.addEventListener('input', (e) => {
        APP_STATE.welcomeData.customTheme = e.target.value;
        if (e.target.value && !customThemeCheckbox.checked) {
            customThemeCheckbox.checked = true;
        } else if (!e.target.value && customThemeCheckbox.checked) {
            customThemeCheckbox.checked = false;
        }
        saveState();
    });

    // Form inputs
    locationInput.addEventListener('input', (e) => {
        APP_STATE.welcomeData.location = e.target.value;
        saveState();
    });

    walkLengthInput.addEventListener('input', (e) => {
        APP_STATE.welcomeData.walkLength = e.target.value;
        saveState();
    });

    descriptionTextarea.addEventListener('input', (e) => {
        APP_STATE.welcomeData.description = e.target.value;
        saveState();
    });

    // Reset button
    resetBtn.addEventListener('click', resetAppState);

    // Next button
    nextBtn.addEventListener('click', () => {
        saveState();
        navigateToPage('archive');
    });

    function updateThemeCheckboxStates() {
        themeCheckboxes.forEach(checkbox => {
            const isChecked = checkbox.checked;
            const isAtMaxLimit = APP_STATE.welcomeData.themes.length >= MAX_THEMES;
            checkbox.disabled = !isChecked && isAtMaxLimit;
        });
    }
}