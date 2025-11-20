import { saveState } from './state.js';

/**
 * Get current page name
 */
export function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('welcome')) return 'welcome';
    if (path.includes('archive')) return 'archive';
    if (path.includes('categorize')) return 'categorize';
    if (path.includes('studio')) return 'studio';
    if (path.includes('audio')) return 'audio';
    return 'welcome';
}

/**
 * Navigate to a page
 */
export function navigateToPage(pageName) {
    saveState();
    location.href = `${pageName}.html`;
}