import { APP_STATE, loadState, saveState } from './global-state.js';
import { navigateToPage } from './nav.js';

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

