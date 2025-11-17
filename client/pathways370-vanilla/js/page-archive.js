import { APP_STATE, loadState, saveState } from './global-state.js';
import { navigateToPage } from './nav.js';

/* ===== ARCHIVE PAGE ===== */
function initArchivePage() {
    const fileUploadInput = document.getElementById('file-upload');
    const filesList = document.getElementById('filesList');
    const nextBtn = document.getElementById('archiveNextBtn');

    if (!fileUploadInput) return;

    loadState();
    renderArchiveFiles();

    fileUploadInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            const newFiles = Array.from(e.target.files).map((file, idx) => ({
                id: `file-${Date.now()}-${idx}`,
                name: file.name,
                selected: false,
                status: 'empty'
            }));
            APP_STATE.archiveFiles = [...APP_STATE.archiveFiles, ...newFiles];
            saveState();
            renderArchiveFiles();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (APP_STATE.archiveFiles.length >= 3) {
            saveState();
            navigateToPage('categorize');
        }
    });

    function renderArchiveFiles() {
        filesList.innerHTML = '';
        APP_STATE.archiveFiles.forEach(file => {
            const fileDiv = document.createElement('div');
            fileDiv.className = 'flex items-center justify-between p-10 bg-white rounded-2xl';
            fileDiv.style.border = '4px solid rgba(190, 204, 232, 1)';

            const statusColor = file.status === 'pass' ? '#A3C319' :
                file.status === 'fail' ? '#F3843C' : 'transparent';
            const statusBorder = file.status === 'empty' ? '2px solid #D9D9D9' : 'none';

            fileDiv.innerHTML = `
                <div class="flex items-center gap-5 flex-1">
                    <div class="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                         style="background-color: ${statusColor}; border: ${statusBorder};">
                        ${file.status === 'pass' ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8L5 13L15 3" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
                        ${file.status === 'fail' ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="1.5" fill="white"/><rect x="7" y="9" width="2" height="4" rx="1" fill="white"/></svg>' : ''}
                    </div>
                    <span class="text-xl" style="color: #2e2d2d;">${file.name}</span>
                </div>
                <button class="remove-file-btn" data-id="${file.id}">
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        <path d="M27 9L9 27M9 9L27 27" stroke="#1A0089" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            `;

            filesList.appendChild(fileDiv);
        });

        // Add remove file listeners
        document.querySelectorAll('.remove-file-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const fileId = e.currentTarget.getAttribute('data-id');
                APP_STATE.archiveFiles = APP_STATE.archiveFiles.filter(f => f.id !== fileId);
                saveState();
                renderArchiveFiles();
            });
        });

        // Update button state
        if (nextBtn) {
            nextBtn.disabled = APP_STATE.archiveFiles.length < 3;
            if (APP_STATE.archiveFiles.length >= 3) {
                nextBtn.className = nextBtn.className.replace(/bg-gray-\d+ text-gray-\d+ border-gray-\d+ cursor-not-allowed/,
                    'bg-primary-dark text-text-light border-primary-dark hover:bg-primary-dark/90');
            }
        }
    }
}