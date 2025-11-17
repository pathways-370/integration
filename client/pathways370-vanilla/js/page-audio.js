import { APP_STATE, loadState, saveState } from './global-state.js';
import { navigateToPage } from './nav.js';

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
};

