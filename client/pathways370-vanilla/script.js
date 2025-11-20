// Global state management
const APP_STATE = {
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
    currentPage: getCurrentPage()
};

const STORAGE_KEY = 'pathways370_state';
const MAX_THEMES = 3;
const THEME_OPTIONS = [
    'History',
    'Architecture',
    'Food',
    'Nature',
    'Memory / Personal Story',
    'Community Voices'
];

/**
 * Get current page name
 */
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('welcome')) return 'welcome';
    if (path.includes('archive')) return 'archive';
    if (path.includes('categorize')) return 'categorize';
    if (path.includes('studio')) return 'studio';
    if (path.includes('audio')) return 'audio';
    return 'welcome';
}

/**
 * Load saved state from localStorage
 */
function loadState() {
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
function saveState() {
    const stateToSave = {
        ...APP_STATE,
        usedBlocks: Array.from(APP_STATE.usedBlocks)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
}

/**
 * Reset all application state
 */
function resetAppState() {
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

/**
 * Navigate to a page
 */
function navigateToPage(pageName) {
    saveState();
    location.href = `${pageName}.html`;
}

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

/* ===== STUDIO PAGE ===== */
function initStudioPage() {
    const locationsContainer = document.getElementById('locationsContainer');
    const newLocationInput = document.getElementById('newLocationInput');
    const locationSpecificContent = document.getElementById('locationSpecificContent');
    const generatedContent = document.getElementById('generatedContent');
    const addMoreBtn = document.getElementById('studioAddMoreBtn');
    const createAudioBtn = document.getElementById('studioCreateAudioBtn');

    if (!locationsContainer || !newLocationInput) return;

    loadState();

    const locationSpecificBlocks = [
        'Beneath the building, the hum of the city pulses,  a reminder that everything above is connected to what moves below. The tracks tell stories of workers, travelers, and the invisible rhythms of urban life.',
        'Once, this space held the heartbeat of the city\'s transit economy. Millions in coins counted and sorted daily. The air buzzed with mechanical whirring and the scent of metal and oil.',
        'Deep in the corridors, forgotten things told their own stories; umbrellas, books, rings, and half-written letters. Each item waiting to be claimed, a snapshot of a moment lost in the city\'s flow.',
        'Hidden behind reinforced doors, this room once connected all of New York\'s subway signals and communications. Wires and voices intertwined. Operators sending invisible messages through the city\'s veins.'
    ];

    const generatedBlocks = [
        'Beneath 370 Jay Street runs one of the earliest sections of Brooklyn\'s subway network, built to link boroughs and workers in the 1930s.',
        'For nearly half a century, this room was where every subway coin in New York ended its journey.',
        'Hidden within the building\'s lower corridors, the Lost Property Office quietly held fragments of millions of New Yorkers\' days.',
        'The tunnels were carved by hand and machine, layered with decades of dust and echoes from passing trains.',
        'Thousands of tokens clinked through counting machines each day, guarded behind reinforced walls.',
        'Look to your left, in the corner you can image a bird cage that once held a peacock left on the subway train one summer afternoon. Who came back to claim it?',
        'These tracks carried not just commuters, but the pulse of a city learning to move as one.',
        'The space once buzzed with the rhythms of precision — human and mechanical keeping the city\'s transit economy alive.',
        'Back then lot of books were left on the trains. Imagine a stack high book from various authors.'
    ];

    // Initialize locations if empty
    if (APP_STATE.locations.length === 0) {
        APP_STATE.locations = [
            {
                id: `location-${Date.now()}`,
                title: 'Main Entrance',
                locationSpecificContents: [],
                contentBlocks: [],
                instructions: ''
            }
        ];
    }

    renderLocations();
    renderBlocks();

    if (locationsContainer) {
        locationsContainer.addEventListener('input', (e) => {

            if (e.target.classList.contains('instruction-input')) {

                const locationId = e.target.getAttribute('data-id');
                const newText = e.target.value;

                const location = APP_STATE.locations.find(loc => loc.id === locationId);

                if (location) {
                    location.instructions = newText;
                    saveState(); // Save the change!
                }
            }
        });
    }

    // Attach event listener for new location input
    if (newLocationInput) {
        newLocationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const value = newLocationInput.value.trim();
                if (value) {
                    APP_STATE.locations.push({
                        id: `location-${Date.now()}`,
                        title: value,
                        locationSpecificContents: [],
                        contentBlocks: [],
                        instructions: ''
                    });
                    newLocationInput.value = '';
                    saveState();
                    renderLocations();
                    newLocationInput.focus();
                }
            }
        });
    }

    addMoreBtn.addEventListener('click', () => {
        saveState();
        navigateToPage('archive');
    });

    createAudioBtn.addEventListener('click', () => {
        saveState();
        navigateToPage('audio');
    });

    function renderLocations() {
        // Remove all existing location divs (but keep the input)
        const existingLocations = locationsContainer.querySelectorAll('[data-location-id]');
        existingLocations.forEach(el => el.remove());

        // Create and insert location divs
        APP_STATE.locations.forEach(location => {
            const locDiv = document.createElement('div');
            locDiv.setAttribute('data-location-id', location.id);
            locDiv.className = 'p-5 sm:p-10 flex flex-col gap-5 rounded-2xl bg-white border-2 border-primary-dark border-solid';

            locDiv.innerHTML = `
                <div class="flex items-center justify-between w-full">
                    <h3 class="text-xl sm:text-3xl font-bold">${location.title}</h3>
                    <button class="delete-location-btn p-1 sm:p-2 hover:bg-red-100 rounded-lg"
                            data-id="${location.id}">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M3 5H17M8 9V15M12 9V15M4 5L5 16C5 16.5304 5.21071 17.0391 5.58579 17.4142C5.96086 17.7893 6.46957 18 7 18H13C13.5304 18 14.0391 17.7893 14.4142 17.4142C14.7893 17.0391 15 16.5304 15 16L16 5M7 5V3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2H12C12.2652 2 12.5196 2.10536 12.7071 2.29289C12.8946 2.48043 13 2.73478 13 3V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
                <div class="location-drop-zone p-5 sm:p-10 flex flex-col gap-5 rounded-2xl border-2 border-primary-dark bg-white shadow-md" data-location-id="${location.id}" style="min-height: 120px;">
                    ${location.locationSpecificContents.length > 0 || location.contentBlocks.length > 0 ? `
                        ${location.locationSpecificContents.map((content, idx) => `
                            <div class="location-block flex justify-between items-center gap-2.5 w-full p-2 group rounded" style="background-color: rgba(26, 0, 137, 0.1);">
                                <p class="flex-1 text-base leading-6 self-center">${content}</p>
                                <button class="remove-block-btn opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 p-0.5 hover:bg-gray-200 rounded-lg" data-location="${location.id}" data-content="${content}" data-type="location">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM7 9C6.44772 9 6 9.44772 6 10C6 10.5523 6.44772 11 7 11C7.55228 11 8 10.5523 8 10C8 9.44772 7.55228 9 7 9ZM10 9C9.44772 9 9 9.44772 9 10C9 10.5523 9.44772 11 10 11C10.5523 11 11 10.5523 11 10C11 9.44772 10.5523 9 10 9ZM13 9C12.4477 9 12 9.44772 12 10C12 10.5523 12.4477 11 13 11C13.5523 11 14 10.5523 14 10C14 9.44772 13.5523 9 13 9Z" fill="rgba(243, 132, 60, 1)"/>
                                    </svg>
                                </button>
                            </div>
                        `).join('')}
                        ${location.contentBlocks.map((content, idx) => `
                            <div class="content-block flex justify-between items-center gap-2.5 w-full p-2 group rounded border-2 border-highlight-primary bg-highlight-primary/10" style="cursor: move;">
                                <p class="text-base leading-6 flex-1 self-center">${content}</p>
                                <button class="remove-block-btn opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 p-0.5 hover:bg-highlight-primary/20 rounded-lg" data-location="${location.id}" data-content="${content}" data-type="content">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM7 9C6.44772 9 6 9.44772 6 10C6 10.5523 6.44772 11 7 11C7.55228 11 8 10.5523 8 10C8 9.44772 7.55228 9 7 9ZM10 9C9.44772 9 9 9.44772 9 10C9 10.5523 9.44772 11 10 11C10.5523 11 11 10.5523 11 10C11 9.44772 10.5523 9 10 9ZM13 9C12.4477 9 12 9.44772 12 10C12 10.5523 12.4477 11 13 11C13.5523 11 14 10.5523 14 10C14 9.44772 13.5523 9 13 9Z" fill="rgba(243, 132, 60, 1)"/>
                                    </svg>
                                </button>
                            </div>
                        `).join('')}
                    ` : '<p style="color: rgba(155, 155, 155, 1);">Drag content blocks here</p>'}
                </div>
                <div class="p-5 sm:p-10 flex flex-col gap-5 rounded-2xl border-2 border-primary-dark bg-white shadow-md">
                    <p class="text-lg italic">Add instructions on how to move to the next space.</p>
                    <div class="relative">
                        <textarea placeholder="Walk over to the elevator..."
                                  class="w-full min-h-[80px] px-4 py-3 border border-border rounded-md text-base resize-none focus:outline-none focus:ring-2 focus:ring-primary-dark instruction-input" data-id="${location.id}"rows="3">${location.instructions || ''}</textarea>
                    </div>
                </div>
            `;

            // Insert before the input
            locationsContainer.insertBefore(locDiv, newLocationInput);
        });

        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-location-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const locId = e.currentTarget.getAttribute('data-id');
                if (confirm('Delete this location?')) {
                    // Find location to delete
                    const locationToDelete = APP_STATE.locations.find(l => l.id === locId);

                    // Return all blocks to the bank
                    if (locationToDelete) {
                        // Remove location-specific content from used set
                        locationToDelete.locationSpecificContents.forEach(content => {
                            APP_STATE.usedBlocks.delete(content);
                        });

                        // Remove generated content from used set
                        locationToDelete.contentBlocks.forEach(content => {
                            APP_STATE.usedBlocks.delete(content);
                        });
                    }

                    // Delete the location
                    APP_STATE.locations = APP_STATE.locations.filter(l => l.id !== locId);
                    saveState();
                    renderLocations();
                    renderBlocks();
                }
            });
        });

        // Add event listeners to remove block buttons
        document.querySelectorAll('.remove-block-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const locationId = e.currentTarget.getAttribute('data-location');
                const content = e.currentTarget.getAttribute('data-content');
                const type = e.currentTarget.getAttribute('data-type');

                // Remove block from location
                const location = APP_STATE.locations.find(l => l.id === locationId);
                if (location) {
                    if (type === 'location') {
                        location.locationSpecificContents = location.locationSpecificContents.filter(c => c !== content);
                    } else {
                        location.contentBlocks = location.contentBlocks.filter(c => c !== content);
                    }
                    // Remove from used blocks
                    APP_STATE.usedBlocks.delete(content);
                    saveState();
                    renderLocations();
                    renderBlocks();
                }
            });
        });

        // Add drag-over and drop listeners to location drop zones
        document.querySelectorAll('.location-drop-zone').forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.style.backgroundColor = 'rgba(163, 195, 25, 0.05)';
            });

            zone.addEventListener('dragleave', (e) => {
                zone.style.backgroundColor = 'transparent';
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.style.backgroundColor = 'transparent';

                if (APP_STATE.draggedContent) {
                    const locationId = zone.getAttribute('data-location-id');
                    const location = APP_STATE.locations.find(l => l.id === locationId);

                    if (location) {
                        const { type, content, sourceLocationId } = APP_STATE.draggedContent;

                        // Remove from source location if it came from one
                        if (sourceLocationId) {
                            const sourceLoc = APP_STATE.locations.find(l => l.id === sourceLocationId);
                            if (sourceLoc) {
                                if (type === 'location') {
                                    sourceLoc.locationSpecificContents = sourceLoc.locationSpecificContents.filter(c => c !== content);
                                } else {
                                    sourceLoc.contentBlocks = sourceLoc.contentBlocks.filter(c => c !== content);
                                }
                            }
                        }

                        // Add to target location
                        if (type === 'location') {
                            if (!location.locationSpecificContents.includes(content)) {
                                location.locationSpecificContents.push(content);
                            }
                        } else {
                            if (!location.contentBlocks.includes(content)) {
                                location.contentBlocks.push(content);
                            }
                        }

                        // Mark as used
                        APP_STATE.usedBlocks.add(content);
                        APP_STATE.draggedContent = null;
                        saveState();
                        renderLocations();
                        renderBlocks();
                    }
                }
            });
        });
    }

    function renderBlocks() {
        locationSpecificContent.innerHTML = '';
        generatedContent.innerHTML = '';

        // Filter location-specific blocks to hide used ones
        locationSpecificBlocks.forEach((content, idx) => {
            if (!APP_STATE.usedBlocks.has(content)) {
                const blockDiv = document.createElement('div');
                blockDiv.className = 'w-full md:w-[calc(50%-14px)] h-auto border-2 border-primary-dark border-solid rounded-2xl flex items-start cursor-move hover:shadow-lg transition-shadow';
                blockDiv.setAttribute('draggable', 'true');
                blockDiv.style.padding = 'clamp(8px, 5vw, 20px) clamp(5px, 5vw, 20px)';
                blockDiv.innerHTML = `<p class="text-base leading-6 h-auto self-center">${content}</p>`;

                blockDiv.addEventListener('dragstart', (e) => {
                    APP_STATE.draggedContent = {
                        type: 'location',
                        content: content,
                        sourceLocationId: null
                    };
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);
                });

                blockDiv.addEventListener('dragend', (e) => {
                    APP_STATE.draggedContent = null;
                });

                locationSpecificContent.appendChild(blockDiv);
            }
        });

        // Filter generated blocks to hide used ones
        generatedBlocks.forEach((content, idx) => {
            if (!APP_STATE.usedBlocks.has(content)) {
                const blockDiv = document.createElement('div');
                blockDiv.className = 'w-full md:w-[calc(50%-14px)] h-auto border-2 border-highlight-primary border-solid rounded-2xl flex items-start cursor-move hover:shadow-lg transition-shadow';
                blockDiv.setAttribute('draggable', 'true');
                blockDiv.style.padding = 'clamp(8px, 5vw, 20px) clamp(5px, 5vw, 20px)';
                blockDiv.innerHTML = `<p class="text-base leading-6 self-center">${content}</p>`;

                blockDiv.addEventListener('dragstart', (e) => {
                    APP_STATE.draggedContent = {
                        type: 'content',
                        content: content,
                        sourceLocationId: null
                    };
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/html', e.currentTarget.innerHTML);
                });

                blockDiv.addEventListener('dragend', (e) => {
                    APP_STATE.draggedContent = null;
                });

                generatedContent.appendChild(blockDiv);
            }
        });
    }


}

/* ===== AUDIO PAGE ===== */
export function initAudioPage() {
    console.log("Audio page is loading...");
    const versionsContainer = document.getElementById('versionsContainer');
    const addVersionBtn = document.getElementById('addVersionBtn');
    const returnBtn = document.getElementById('audioReturnBtn');

    if (!versionsContainer) return;

    // 1. Load state FIRST
    loadState();

    // 2. Initialize .transcripts object
    if (!APP_STATE.transcripts) {
        APP_STATE.transcripts = {};
    }

    // 3. Initialize .selections object
    if (!APP_STATE.selections) {
        APP_STATE.selections = {};
    }

    // 4. Initialize versions if empty
    if (APP_STATE.versions.length === 0) {
        APP_STATE.versions = [1];
    }

    // 5. CRITICAL: Initialize selections FOR EACH existing version
    // This ensures child objects { 1: {}, 2: {} } exist
    APP_STATE.versions.forEach(versionNumber => {
        if (!APP_STATE.selections[versionNumber]) {
            APP_STATE.selections[versionNumber] = {};
        }
    });

    // 6. NOW call renderVersions()
    renderVersions();

    // 7. Add button listeners
    addVersionBtn.addEventListener('click', () => {
        const newVersion = Math.max(...APP_STATE.versions) + 1;
        APP_STATE.versions.push(newVersion);

        // --- CRITICAL (for new versions) ---
        // You MUST also initialize selections for the NEW version
        if (!APP_STATE.selections[newVersion]) {
            APP_STATE.selections[newVersion] = {};
        }
        // --- END ADD ---

        saveState();
        renderVersions();
    });

    returnBtn.addEventListener('click', () => {
        saveState();
        navigateToPage('studio');
    });

    function renderVersions() {
        versionsContainer.innerHTML = '';

        APP_STATE.versions.forEach(versionNumber => {
            const versionDiv = document.createElement('div');
            versionDiv.className = 'w-full max-w-5xl mx-auto p-5 sm:p-10 md:p-15 border border-border rounded-3xl shadow-lg flex flex-col gap-10';

            // Get the saved transcript for this version, or use an empty string
            const savedTranscript = APP_STATE.transcripts[versionNumber] || '';

            const deleteBtn = APP_STATE.versions.length > 1 ?
                `<button class="px-4 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors delete-version-btn"
                         data-version="${versionNumber}">Delete</button>` : '';

            versionDiv.innerHTML = `
                <div class="flex items-center justify-between gap-7">
                    <div class="flex items-center gap-7">
                        <div class="w-12 h-12 rounded border-4 border-primary-dark"></div>
                        <h3 class="text-2xl sm:text-4xl md:text-5xl font-bold">Version ${versionNumber}</h3>
                    </div>
                    ${deleteBtn}
                </div>

                <div class="flex flex-col md:flex-row items-end gap-10">
                    <div class="flex-1 flex flex-col gap-4">
                        <h4 class="text-xl sm:text-3xl font-bold">Voice</h4>
                        <div class="flex flex-wrap gap-4">
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark gender-select autosave-select" data-version="${versionNumber}" data-name="gender">
                                <option value="">Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Non-binary</option>
                            </select>
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark age-select autosave-select" data-version="${versionNumber}" data-name="age">
                                <option value="">Age</option>
                                <option>Child</option>
                                <option>Teen / Young Adult</option>
                                <option>Adult</option>
                                <option>Older Adult</option>
                            </select>
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark tone-select autosave-select" data-version="${versionNumber}" data-name="tone">
                                <option value="">Tone</option>
                                <option>Calm & Low</option>
                                <option>Neutral & Balanced</option>
                                <option>Bright & Energetic</option>
                            </select>
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark accent-select autosave-select" data-version="${versionNumber}" data-name="accent">
                                <option value="">Accent / Dialect</option>
                                <option>American (General)</option>
                                <option>American (Southern)</option>
                                <option>American (New York)</option>
                                <option>British (RP)</option>
                                <option>British (Northern)</option>
                                <option>Scottish</option>
                                <option>Welsh</option>
                                <option>Australian</option>
                                <option>Canadian</option>
                                <option>Indian English</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row justify-between items-end gap-10">
                    <div class="flex-1 flex flex-col gap-4">
                        <h4 class="text-xl sm:text-3xl font-bold">Narration</h4>
                        <div class="flex flex-wrap gap-4">
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark audience-select autosave-select" data-version="${versionNumber}" data-name="audience">
                                <option value="">Audience</option>
                                <option>General</option>
                                <option>Children</option>
                                <option>Students</option>
                                <option>Adults</option>
                                <option>Professionals</option>
                                <option>Tourists</option>
                            </select>
                            <select class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark speaking-style-select autosave-select" data-version="${versionNumber}" data-name="speakingStyle">
                                <option value="">Speaking Style</option>
                                <option>Conversational</option>
                                <option>Educational / Informative</option>
                                <option>Poetic</option>
                                <option>Reflective</option>
                                <option>Humorous</option>
                                <option>Inquisitive</option>
                                <option>Emotional</option>
                                <option>Documentary</option>
                            </select>
                            <div class="flex flex-col gap-2">
                                <label class="text-sm font-bold">Extra Notes</label>
                                <input type="text" placeholder="Other..." class="px-2 py-2 rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-primary-dark extra-notes-input autosave-input" data-version="${versionNumber}" data-name="extraNotes" />
                            </div>
                        </div>
                    </div>
                </div>

                <button class="px-5 sm:px-10 py-3 sm:py-5 bg-secondary-dark text-text-light font-bold text-lg sm:text-2xl rounded-2xl border-2 border-secondary-dark hover:bg-secondary-dark/90 transition-colors flex items-center gap-5 self-start generate-transcript-btn" data-version="${versionNumber}">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2.54199 5.41406C2.61935 5.40138 2.69814 5.42637 2.75488 5.48047L3.68164 6.36328C3.75543 6.43392 3.77837 6.54289 3.74023 6.6377C3.56929 7.06278 3.47266 7.52114 3.47266 8C3.47266 10.0236 5.13606 11.7007 7.25 11.8242V10.333C7.25013 10.2332 7.30962 10.1429 7.40137 10.1035C7.49336 10.0642 7.60047 10.0833 7.67285 10.1523L10.1172 12.4854C10.1666 12.5325 10.1943 12.5987 10.1943 12.667C10.1942 12.7352 10.1665 12.8006 10.1172 12.8477L7.67285 15.1807C7.60047 15.2498 7.49336 15.2689 7.40137 15.2295C7.30958 15.19 7.25 15.0999 7.25 15V13.4941C4.2046 13.3686 1.75 10.9627 1.75 8C1.75 7.11595 1.974 6.28375 2.36133 5.54492L2.39355 5.49707C2.43139 5.45346 2.48385 5.42364 2.54199 5.41406ZM7.59863 0.770508C7.69042 0.809954 7.75 0.900074 7.75 1V2.50488C10.7954 2.63036 13.25 5.03727 13.25 8C13.25 8.88405 13.026 9.71625 12.6387 10.4551C12.6022 10.5245 12.5354 10.5732 12.458 10.5859C12.3806 10.5986 12.3019 10.5736 12.2451 10.5195L11.3184 9.63672C11.2446 9.56608 11.2216 9.45711 11.2598 9.3623C11.4307 8.93722 11.5273 8.47886 11.5273 8C11.5273 5.97641 9.86397 4.29833 7.75 4.1748V5.66699C7.74987 5.76683 7.69038 5.85711 7.59863 5.89648C7.50664 5.93585 7.39953 5.91674 7.32715 5.84766L4.88281 3.51465C4.83339 3.46747 4.80566 3.40133 4.80566 3.33301C4.80575 3.26481 4.83347 3.19944 4.88281 3.15234L7.32715 0.819336C7.39953 0.750248 7.50664 0.731145 7.59863 0.770508Z" fill="white" stroke="white" stroke-width="0.5" stroke-linejoin="round"/>
                    </svg>
                    Update Transcript
                </button>

                <div class="px-0 sm:px-10 py-10 border-2 border-white rounded-2xl flex flex-col gap-5">
                    <div class="flex justify-between items-start">
                        <h4 class="text-lg sm:text-2xl font-bold">Transcript</h4>
                        <button class="toggle-transcript-btn" data-version="${versionNumber}">
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style="transform: rotate(0deg); transition: transform 0.3s;">
                                <path d="M19.878 26.0992C19.4552 26.5271 19.2438 26.7411 19.0251 26.8716C18.3937 27.2486 17.6063 27.2486 16.9749 26.8716C16.7562 26.7411 16.5448 26.5271 16.122 26.0992L3.83319 13.6611C3.41946 13.2424 3.21259 13.033 3.08586 12.8167C2.72006 12.1923 2.72006 11.419 3.08586 10.7947C3.21259 10.5784 3.41946 10.369 3.83319 9.95021L3.88405 9.89873C4.30645 9.4712 4.51766 9.25743 4.73611 9.12697C5.36704 8.75019 6.15378 8.74976 6.78512 9.12586C7.00371 9.25608 7.21515 9.46961 7.63802 9.89669L16.124 18.4671C16.5465 18.8937 16.7577 19.107 16.9761 19.2372C17.6069 19.6131 18.3931 19.6131 19.0239 19.2372C19.2423 19.107 19.4535 18.8937 19.876 18.4671L28.362 9.89669C28.7849 9.46961 28.9963 9.25608 29.2149 9.12586C29.8462 8.74976 30.633 8.75019 31.2639 9.12697C31.4823 9.25743 31.6935 9.4712 32.1159 9.89873L32.1668 9.95021C32.5805 10.369 32.7874 10.5784 32.9141 10.7947C33.2799 11.419 33.2799 12.1923 32.9141 12.8167C32.7874 13.033 32.5805 13.2424 32.1668 13.6611L19.878 26.0992Z" fill="#151314"/>
                            </svg>
                        </button>
                    </div>
                    <div class="transcript-content-${versionNumber} hidden p-5 bg-gray-50 rounded-lg">
                    <textarea class="w-full min-h-[200px] text-base sm:text-lg leading-relaxed p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-dark resize-none transcript-textarea" data-version="${versionNumber}" placeholder="Your transcript will appear here...">${savedTranscript}</textarea>
                </div>
                </div>

                <div class="flex flex-col gap-4 border-t border-border pt-6">
                    <h4 class="text-lg sm:text-2xl font-bold">Audio Player</h4>
                    <div class="flex items-center gap-4">
                        <button class="play-button flex-shrink-0 w-12 h-12 rounded-full bg-primary-dark text-white hover:bg-primary-dark/90 transition-colors flex items-center justify-center" data-version="${versionNumber}">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </button>
                        <div class="flex-1">
                            <div class="progress-bar h-1 bg-gray-300 rounded-full cursor-pointer" data-version="${versionNumber}">
                                <div class="progress-fill h-full bg-primary-dark rounded-full" style="width: 0%"></div>
                            </div>
                        </div>
                        <span class="text-sm text-gray-600 font-semibold w-10 text-right time-display" data-version="${versionNumber}">0:00</span>
                    </div>
                </div>
            `;

            versionsContainer.appendChild(versionDiv);
        });

        document.querySelectorAll('.toggle-transcript-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const version = e.currentTarget.getAttribute('data-version');
                const content = document.querySelector(`.transcript-content-${version}`);
                content.classList.toggle('hidden');
                const svg = e.currentTarget.querySelector('svg');
                const currentRotation = svg.style.transform.match(/rotate\(([0-9]+)deg\)/);
                const newRotation = currentRotation ?
                    (parseInt(currentRotation[1]) + 180) % 360 : 180;
                svg.style.transform = `rotate(${newRotation}deg)`;
            });
        });

        document.querySelectorAll('.delete-version-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const versionNum = parseInt(e.currentTarget.getAttribute('data-version'));
                APP_STATE.versions = APP_STATE.versions.filter(v => v !== versionNum);
                saveState();
                renderVersions();
            });
        });

        // Audio player listeners
        document.querySelectorAll('.play-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const version = e.currentTarget.getAttribute('data-version');
                const playBtn = e.currentTarget;
                const svg = playBtn.querySelector('svg');

                // Toggle play/pause (mock implementation)
                if (playBtn.classList.contains('playing')) {
                    playBtn.classList.remove('playing');
                    svg.innerHTML = '<path d="M8 5v14l11-7z" fill="currentColor"/>';
                } else {
                    playBtn.classList.add('playing');
                    svg.innerHTML = '<path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" fill="currentColor"/>';
                }
            });
        });

        document.querySelectorAll('.progress-bar').forEach(bar => {
            bar.addEventListener('click', (e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;
                const fill = e.currentTarget.querySelector('.progress-fill');
                fill.style.width = (percent * 100) + '%';
            });
        });
        document.querySelectorAll('.generate-transcript-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const versionNum = e.currentTarget.getAttribute('data-version');

                // Call your main function, passing in the version number
                generateTranscript(versionNum);
            });
        });
        document.querySelectorAll('.autosave-select').forEach(select => {
            const versionNum = select.getAttribute('data-version');
            const name = select.getAttribute('data-name');

            // 1. LOAD the saved value from APP_STATE
            const savedValue = APP_STATE.selections[versionNum]?.[name];
            if (savedValue) {
                select.value = savedValue;
            }

            // 2. SAVE new changes
            select.addEventListener('change', (e) => {
                APP_STATE.selections[versionNum][name] = e.target.value;
                saveState();
            });
        });
        document.querySelectorAll('.autosave-input').forEach(input => {
            const versionNum = input.getAttribute('data-version');
            const name = input.getAttribute('data-name');

            // 1. LOAD the saved value
            const savedValue = APP_STATE.selections[versionNum]?.[name];
            if (savedValue) {
                input.value = savedValue;
            }

            // 2. SAVE new changes
            input.addEventListener('input', (e) => {
                APP_STATE.selections[versionNum][name] = e.target.value;
                saveState();
            });
        });
        document.querySelectorAll('.transcript-textarea').forEach(textarea => {
            textarea.addEventListener('input', (e) => {
                const versionNum = e.target.getAttribute('data-version');
                const content = e.target.value;

                // Update the state and save it
                APP_STATE.transcripts[versionNum] = content;
                saveState();
            });
        });
    }
}

/* ===== INITIALIZATION ===== */
function initPage() {
    const currentPage = getCurrentPage();

    switch (currentPage) {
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
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}


// AI CONNECTOR STUDIO>AUDIO

async function generateTranscript(versionNumber) {

    console.log(`1. Starting generation for version ${versionNumber}...`);

    // Find the button that was clicked to show a loading state
    const btn = document.querySelector(`.generate-transcript-btn[data-version="${versionNumber}"]`);
    if (btn) {
        btn.innerHTML = "Generating..."; // Simple loading state
        btn.disabled = true;
    }

    try {
        // --- 1. Gather Location Data ---
        // This pulls the location data directly from your app's global state.
        const locations = APP_STATE.locations;

        // --- 2. Gather Style Data ---
        // Find the inputs for the specific version that was clicked
        const audienceEl = document.querySelector(`.audience-select[data-version="${versionNumber}"]`);
        const speakingStyleEl = document.querySelector(`.speaking-style-select[data-version="${versionNumber}"]`);
        const extraNotesEl = document.querySelector(`.extra-notes-input[data-version="${versionNumber}"]`);

        // Get their values
        const audience = audienceEl.value;
        const speakingStyle = speakingStyleEl.value;
        const extraNotes = extraNotesEl.value.trim();

        // Build a prompt. We'll add each part only if the user selected it.
        let stylePrompts = [];
        if (audience) {
            stylePrompts.push(`The target audience is: ${audience}.`);
        }
        if (speakingStyle) {
            stylePrompts.push(`The speaking style should be: ${speakingStyle}.`);
        }
        if (extraNotes) {
            stylePrompts.push(`Pay close attention to these extra notes: ${extraNotes}.`);
        }

        // Combine them into a single string for the AI.
        // If nothing was selected, provide a sensible default.
        const style = stylePrompts.length > 0 ?
            stylePrompts.join(' ') :
            'A professional, clear, and informative narrator.'; // Our default style

        // --- 3. Call your API (the fetch code) ---
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            // Send the data in the new structure
            body: JSON.stringify({
                locations: locations, // Send the whole array of location objects
                style: style          // Send the style prompt
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        // --- 4. Display the Transcript ---
        // We need to find the correct textarea for this version
        const transcriptTextarea = document.querySelector(`.transcript-content-${versionNumber} textarea`);
        if (transcriptTextarea) {
            transcriptTextarea.value = data.transcript;
            APP_STATE.transcripts[versionNumber] = data.transcript;
            saveState();
        } else {
            console.error("Could not find textarea for version", versionNumber);
        }

    } catch (error) {
        console.error("Error generating transcript:", error);
        alert("Generation failed. Please check the console for errors.");
    } finally {
        // 5. Reset the button text, whether it succeeded or failed
        if (btn) {
            btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2.54199 5.41406C2.61935 5.40138 2.69814 5.42637 2.75488 5.48047L3.68164 6.36328C3.75543 6.43392 3.77837 6.54289 3.74023 6.6377C3.56929 7.06278 3.47266 7.52114 3.47266 8C3.47266 10.0236 5.13606 11.7007 7.25 11.8242V10.333C7.25013 10.2332 7.30962 10.1429 7.40137 10.1035C7.49336 10.0642 7.60047 10.0833 7.67285 10.1523L10.1172 12.4854C10.1666 12.5325 10.1943 12.5987 10.1943 12.667C10.1942 12.7352 10.1665 12.8006 10.1172 12.8477L7.67285 15.1807C7.60047 15.2498 7.49336 15.2689 7.40137 15.2295C7.30958 15.19 7.25 15.0999 7.25 15V13.4941C4.2046 13.3686 1.75 10.9627 1.75 8C1.75 7.11595 1.974 6.28375 2.36133 5.54492L2.39355 5.49707C2.43139 5.45346 2.48385 5.42364 2.54199 5.41406ZM7.59863 0.770508C7.69042 0.809954 7.75 0.900074 7.75 1V2.50488C10.7954 2.63036 13.25 5.03727 13.25 8C13.25 8.88405 13.026 9.71625 12.6387 10.4551C12.6022 10.5245 12.5354 10.5732 12.458 10.5859C12.3806 10.5986 12.3019 10.5736 12.2451 10.5195L11.3184 9.63672C11.2446 9.56608 11.2216 9.45711 11.2598 9.3623C11.4307 8.93722 11.5273 8.47886 11.5273 8C11.5273 5.97641 9.86397 4.29833 7.75 4.1748V5.66699C7.74987 5.76683 7.69038 5.85711 7.59863 5.89648C7.50664 5.93585 7.39953 5.91674 7.32715 5.84766L4.88281 3.51465C4.83339 3.46747 4.80566 3.40133 4.80566 3.33301C4.80575 3.26481 4.83347 3.19944 4.88281 3.15234L7.32715 0.819336C7.39953 0.750248 7.50664 0.731145 7.59863 0.770508Z" fill="white" stroke="white" stroke-width="0.5" stroke-linejoin="round"/>
          </svg>
          Update Transcript`; // Reset button text and icon
            btn.disabled = false;
        }
    }
}
