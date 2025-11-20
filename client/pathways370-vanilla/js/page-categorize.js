import { APP_STATE, loadState, saveState } from './global-state.js';
import { navigateToPage } from './nav.js';

/* ===== CATEGORIZE PAGE ===== */
function initCategorizePage() {
    const newTagInput = document.getElementById('newTagInput');
    const categoriesContainer = document.getElementById('categoriesContainer');
    const filesList = document.getElementById('filesList');
    const nextBtn = document.getElementById('categorizeNextBtn');

    if (!newTagInput) return;

    loadState();

    // Initialize category tags if empty
    if (APP_STATE.categoryTags.length === 0) {
        APP_STATE.categoryTags = [
            { id: 'tag-1', name: 'History', isSelected: false },
            { id: 'tag-2', name: 'Architecture', isSelected: false },
            { id: 'tag-3', name: 'Documents', isSelected: false }
        ];
    }

    // Initialize file states if empty
    if (Object.keys(APP_STATE.fileStates).length === 0) {
        APP_STATE.archiveFiles.forEach(file => {
            if (!APP_STATE.fileStates[file.id]) {
                APP_STATE.fileStates[file.id] = {
                    locationSpecific: false,
                    selectedTags: []
                };
            }
        });
    }

    renderCategories();
    renderFiles();

    newTagInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && newTagInput.value.trim()) {
            const trimmedTag = newTagInput.value.trim();
            const exists = APP_STATE.categoryTags.some(t => t.name === trimmedTag);

            if (!exists) {
                APP_STATE.categoryTags.push({
                    id: `tag-${Date.now()}`,
                    name: trimmedTag,
                    isSelected: true
                });
            } else {
                const tag = APP_STATE.categoryTags.find(t => t.name === trimmedTag);
                if (tag) tag.isSelected = true;
            }
            newTagInput.value = '';
            saveState();
            renderCategories();
            renderFiles();
        }
    });

    nextBtn.addEventListener('click', () => {
        saveState();
        navigateToPage('studio');
    });

    function renderCategories() {
        categoriesContainer.innerHTML = '';

        APP_STATE.categoryTags.forEach(tag => {
            const btn = document.createElement('button');
            btn.className = tag.isSelected ?
                'px-2 py-2 rounded-md text-base bg-primary-dark text-text-light shadow-sm flex items-center gap-2' :
                'px-2 py-2 rounded-md text-base bg-gray-100 text-text-dark shadow-sm flex items-center gap-2';

            btn.innerHTML = `
                ${tag.isSelected ? '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
                <span>${tag.name}</span>
            `;

            btn.addEventListener('click', () => {
                tag.isSelected = !tag.isSelected;
                saveState();
                renderCategories();
                renderFiles();
            });

            categoriesContainer.appendChild(btn);
        });

        categoriesContainer.appendChild(newTagInput);
    }

    function renderFiles() {
        filesList.innerHTML = '';

        APP_STATE.archiveFiles.forEach(file => {
            // Initialize file state if not exists
            if (!APP_STATE.fileStates[file.id]) {
                APP_STATE.fileStates[file.id] = {
                    locationSpecific: false,
                    selectedTags: []
                };
            }

            const fileDiv = document.createElement('div');
            fileDiv.className = 'flex items-start gap-5 p-10 border border-border rounded-2xl';

            const selectedTags = APP_STATE.categoryTags.filter(t => t.isSelected);
            const fileSelectedTags = APP_STATE.fileStates[file.id].selectedTags || [];

            fileDiv.innerHTML = `
                <div class="w-3/4 flex flex-col gap-2.5">
                    <h3 class="text-xl font-bold">${file.name}</h3>
                    <p class="text-xl">Summary created by AI. Currently a string variable in Figma.</p>
                </div>
                <div class="w-1/4 flex flex-col gap-2.5">
                    <h4 class="text-xl font-bold">Category</h4>
                    <div class="flex flex-wrap gap-2" data-file-id="${file.id}">
                    </div>
                </div>
                <div class="flex flex-col items-start gap-2.5 rounded-2xl min-w-[200px] justify-start">
                    <h4 class="text-xl font-bold w-full">Location Specific</h4>
                    <button class="location-specific-btn w-6 h-6 rounded-sm border border-text-dark flex items-center justify-center" data-id="${file.id}"
                            style="background-color: ${APP_STATE.fileStates[file.id].locationSpecific ? '#151314' : 'white'};">
                        ${APP_STATE.fileStates[file.id].locationSpecific ? '<svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5L5 9L13 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
                    </button>
                </div>
            `;

            filesList.appendChild(fileDiv);

            // Add tag buttons to the category div
            const categoryDiv = fileDiv.querySelector('[data-file-id]');
            selectedTags.forEach(tag => {
                const isSelected = fileSelectedTags.includes(tag.name);
                const tagBtn = document.createElement('button');
                tagBtn.className = isSelected ?
                    'px-2 py-2 rounded-md text-base bg-primary-dark text-text-light shadow-sm' :
                    'px-2 py-2 rounded-md text-base bg-gray-100 text-text-dark shadow-sm';
                tagBtn.innerHTML = `<span>${tag.name}</span>`;

                tagBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    toggleFileTag(file.id, tag.name);
                });

                categoryDiv.appendChild(tagBtn);
            });
        });

        document.querySelectorAll('.location-specific-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const fileId = e.currentTarget.getAttribute('data-id');
                if (APP_STATE.fileStates[fileId]) {
                    APP_STATE.fileStates[fileId].locationSpecific = !APP_STATE.fileStates[fileId].locationSpecific;
                    e.currentTarget.style.backgroundColor = APP_STATE.fileStates[fileId].locationSpecific ? '#151314' : 'white';
                    const svg = APP_STATE.fileStates[fileId].locationSpecific ?
                        '<svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5L5 9L13 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '';
                    e.currentTarget.innerHTML = svg;
                    saveState();
                }
            });
        });
    }

    function toggleFileTag(fileId, tagName) {
        if (!APP_STATE.fileStates[fileId]) {
            APP_STATE.fileStates[fileId] = {
                locationSpecific: false,
                selectedTags: []
            };
        }

        const currentTags = APP_STATE.fileStates[fileId].selectedTags || [];
        if (currentTags.includes(tagName)) {
            APP_STATE.fileStates[fileId].selectedTags = currentTags.filter(t => t !== tagName);
        } else {
            APP_STATE.fileStates[fileId].selectedTags = [...currentTags, tagName];
        }

        saveState();
        renderFiles();
    }
}
