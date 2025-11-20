import { APP_STATE, loadState } from './global-state.js';
import { getCurrentPage } from './nav.js';
import { initWelcomePage } from './page-welcome.js';
import { initArchivePage } from './page-archive.js';
import { initCategorizePage } from './page-categorize.js';
import { initStudioPage } from './page-studio.js';
import { initAudioPage } from './page-audio.js';

// Run this when the page is ready
document.addEventListener('DOMContentLoaded', () => {
    // Load state first
    loadState();
    
    const page = getCurrentPage();
    APP_STATE.currentPage = page; // Update the state

    // Call the correct init function based on the current page
    switch (page) {
        case 'welcome':
            initWelcomePage();
            break;
        case 'archive':
            initArchivePage();
            break;
        case 'categorize':
            initCategorizePage();
            break;
        case 'studio':
            initStudioPage();
            break;
        case 'audio':
            initAudioPage();
            break;
        default:
            initWelcomePage();
    }
});