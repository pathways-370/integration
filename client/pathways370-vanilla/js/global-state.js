// Global state management
export const APP_STATE = {
    welcomeData: {
        location: '',
        walkLength: '',
        themes: [],
        customTheme: '',
        description: ''
    },
    archiveFiles: [],
    categoryTags: [],
    fileStates: {},
    locations: [],
    versions: [1],
    usedBlocks: new Set(),
    draggedContent: null,
    currentPage: '' // We'll set this in main.js
};

export const STORAGE_KEY = 'pathways370_state';
export const MAX_THEMES = 3;
export const THEME_OPTIONS = [
    'History',
    'Architecture',
    'Food',
    'Nature',
    'Memory / Personal Story',
    'Community Voices'
];

/**
 * Load saved state from localStorage
 */
export function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const parsedState = JSON.parse(saved);
            Object.assign(APP_STATE, parsedState);
            // Convert usedBlocks array back to Set
            if (Array.isArray(APP_STATE.usedBlocks)) {
                APP_STATE.usedBlocks = new Set(APP_STATE.usedBlocks);
            }
        } catch (e) {
            console.error('Failed to load state:', e);
        }
    }
}

/**
 * Save state to localStorage
 */
export function saveState() {
    const stateToSave = {
        ...APP_STATE,
        usedBlocks: Array.from(APP_STATE.usedBlocks)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
}

/**
 * Reset all application state
 */
export function resetAppState() {
    if (confirm('Are you sure you want to reset the project? All data will be cleared.')) {
        APP_STATE.welcomeData = {
            location: '',
            walkLength: '',
            themes: [],
            customTheme: '',
            description: ''
        };
        APP_STATE.archiveFiles = [];
        APP_STATE.categoryTags = [];
        APP_STATE.locations = [];
        APP_STATE.versions = [1];
        localStorage.removeItem(STORAGE_KEY);
        location.href = 'welcome.html';
    }
}