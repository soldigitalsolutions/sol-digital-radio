document.addEventListener('DOMContentLoaded', () => {
    const audioStream = document.getElementById('audioStream');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playIcon = document.getElementById('playIcon');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const serverStatusIndicator = document.getElementById('serverStatusIndicator');
    const statusText = document.getElementById('statusText');
    
    const currentTrackTitle = document.getElementById('currentTrackTitle');
    const currentTrackCategory = document.getElementById('currentTrackCategory');
    const currentGenreBadge = document.getElementById('currentGenreBadge');
    const stationLogoImg = document.getElementById('stationLogoImg');
    const stationCoverFrame = document.getElementById('stationCoverFrame');
    const stationsCatalogGrid = document.getElementById('stationsCatalogGrid');
    const directoryTabsContainer = document.getElementById('directoryTabs') || document.querySelector('.directory-tabs');
    const liveBadgeIndicator = document.getElementById('liveBadgeIndicator');
    
    const shareAppBtn = document.getElementById('shareAppBtn');
    const shareAppBtnInternal = document.getElementById('shareAppBtnInternal');
    const openAdminModalBtn = document.getElementById('openAdminModalBtn');
    const adminPasswordModal = document.getElementById('adminPasswordModal');
    const adminPasswordInput = document.getElementById('adminPasswordInput');
    const submitPasswordBtn = document.getElementById('submitPasswordBtn');
    const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');
    
    const adminDashboardModal = document.getElementById('adminDashboardModal');
    const closeDashboardBtn = document.getElementById('closeDashboardBtn');
    const downloadIndexBtn = document.getElementById('downloadIndexBtn');
    const addStationBtn = document.getElementById('addStationBtn');
    const inputStationName = document.getElementById('inputStationName');
    const inputStationCategory = document.getElementById('inputStationCategory');
    const inputStationGenre = document.getElementById('inputStationGenre');
    const inputStreamUrl = document.getElementById('inputStreamUrl');
    const inputStationLogo = document.getElementById('inputStationLogo');
    const adminStationsList = document.getElementById('adminStationsList');

    // Elementos del Centro de Ayuda e Instalación
    const openHelpModalBtn = document.getElementById('openHelpModalBtn');
    const helpDashboardModal = document.getElementById('helpDashboardModal');
    const closeHelpDashBtn = document.getElementById('closeHelpDashBtn');
    const deviceTabs = document.querySelectorAll('.device-tab');
    const instrPanes = document.querySelectorAll('.device-instr-pane');
    const installAppBtn = document.getElementById('installAppBtn');

    // Elementos de Sugerencias y Apoyo
    const openSuggestModalBtn = document.getElementById('openSuggestModalBtn');
    const suggestStationModal = document.getElementById('suggestStationModal');
    const closeSuggestModalBtn = document.getElementById('closeSuggestModalBtn');

    const openSupportModalBtn = document.getElementById('openSupportModalBtn');
    const supportProjectModal = document.getElementById('supportProjectModal');
    const closeSupportModalBtn = document.getElementById('closeSupportModalBtn');
    const copyBrebKeyBtn = document.getElementById('copyBrebKeyBtn');
    const brebKeyText = document.getElementById('brebKeyText');

    // VERSIÓN DEL CATÁLOGO: Sube este número (v19, v20...) cada vez que edites las emisoras aquí
    const CATALOG_VERSION = 'sol_stations_v20';

    // Limpia versiones anteriores del almacenamiento local
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('sol_stations_') && key !== CATALOG_VERSION) {
            localStorage.removeItem(key);
        }
    });

    // Catálogo Oficial de Emisoras
    let stations = JSON.parse(localStorage.getItem(CATALOG_VERSION)) || [
        { 
            name: "Olímpica Estéreo Barranquilla 92.1 FM", 
            category: "colombia", 
            genre: "General",
            url: "https://playerservices.streamtheworld.com/api/livestream-redirect/OLP_BARRANQUILLA_SC", 
            logo: "https://static.mytuner.mobi/media/tvos_radios/913/olimpica-stereo-barranquilla-921-fm.a7f8c4c5.png" 
        },
        { 
            name: "Reggaeton 92.3 FM", 
            category: "republica dominicana", 
            genre: "Reggaeton",
            url: "https://streampanel.online/8495/stream", 
            logo: "https://streampanel.online/img/stream_logos/385.jpg?t=1794636709269" 
        },
        { 
            name: "Mix 103.9 Barranquilla", 
            category: "colombia", 
            genre: "General",
            url: "https://playerservices.streamtheworld.com/api/livestream-redirect/MIX_BARRANQUILLAAAC.aac?dist=oro_web", 
            logo: "https://static.mytuner.mobi/media/tvos_radios/577/mix-1039-fm.664b9586.jpg" 
        },
        { 
            name: "La Kalle 96.9", 
            category: "colombia", 
            genre: "General",
            url: "https://playerservices.streamtheworld.com/api/livestream-redirect/LA_KALLE.mp3", 
            logo: "https://thumbnail.anii.io/co/120f8533-a122-11ef-8b9a-60ad4349a14f.webp" 
        },
         { 
            name: "Radio Tiempo Barranquilla 96.1 FM", 
            category: "colombia", 
            genre: "General",
            url: "https://radio.garden/api/ara/content/listen/bQueuUi0/channel.mp3?1721304580410", 
            logo: "https://static-media.streema.com/media/cache/69/a8/69a8ef2eda05a23db7ce4fe3b461c337.jpg" 
        },
         { 
            name: "Dj Mixes Club ", 
            category: "EEUU", 
            genre: "electronica",
            url: "https://radio.djmixes.club/listen/djmixesclub/radio.mp3", 
            logo: "https://djmixes.club/favicon.ico" 
        },
        { 
            name: "80s 90s Super Pop Hits", 
            category: "Australia", 
            genre: "Pop",
            url: "https://s4.myradiostream.com:7344/listen.mp3", 
            logo: "https://cdn.mytuner.mobi/static/ctr/icons/App_192x192/au.png" 
        },
         { 
            name: "Radio Pasion Cristiana", 
            category: "colombia", 
            genre: "General",
            url: "https://stream.zeno.fm/ff5at146ctzuv", 
            logo: "https://images.zeno.fm/8UJWid2yzuklyG4t46NxQ_RChwNKAhm95biVZf62Qnw/rs:fill:304:304/q:75/g:ce:0:0/aHR0cHM6Ly9wcm94eS56ZW5vLmZtL2NvbnRlbnQvc3RhdGlvbnMvYWd4emZucGxibTh0YzNSaGRITnlNZ3NTQ2tGMWRHaERiR2xsYm5RWWdJQ2dpNEtyMkFrTUN4SU9VM1JoZEdsdmJsQnliMlpwYkdVWWdJRGdoLUw3d0FnTW9nRUVlbVZ1YncvaW1hZ2UvP3U9MTY2MDg2NjQ0MDAwMA" 
        },
        { 
            name: "Himnos Cristianos Del Ayer", 
            category: "colombia", 
            genre: "cristiana",
            url: "https://stream.zeno.fm/vkancadp2v8uv", 
            logo: "https://images.zeno.fm/wuiJiKL-mLyUj54hJGGrjRWahSyjQJzwBC2E5xzmERU/rs:fill:304:304/q:75/g:ce:0:0/aHR0cHM6Ly9wcm94eS56ZW5vLmZtL2NvbnRlbnQvc3RhdGlvbnMvYWd4emZucGxibTh0YzNSaGRITnlNZ3NTQ2tGMWRHaERiR2xsYm5RWWdJQ1FsTEQ5eWdvTUN4SU9VM1JoZEdsdmJsQnliMlpwYkdVWWdJQ3dwcWZwbkFrTW9nRUVlbVZ1YncvaW1hZ2UvP3U9MTY2MTU5MTQ3NjAwMA" 
        }
    ];

    let activeStationIndex = 0;
    let currentFilter = 'all';
    let isPlaying = false;
    let isConnecting = false;
    let isManualStop = false;

    // --- FORMATEO AUTOMÁTICO DE PAÍSES Y BANDERAS ---
    function formatCategoryLabel(cat) {
        const normalized = (cat || 'general').trim().toLowerCase();
        const flagsMap = {
            'colombia': '🇨🇴 Colombia',
            'republica dominicana': '🇩🇴 Rep. Dominicana',
            'república dominicana': '🇩🇴 Rep. Dominicana',
            'alemania': '🇩🇪 Alemania',
            'mexico': '🇲🇽 México',
            'méxico': '🇲🇽 México',
            'espana': '🇪🇸 España',
            'españa': '🇪🇸 España',
            'argentina': '🇦🇷 Argentina',
            'estados unidos': '🇺🇸 EE. UU.',
            'usa': '🇺🇸 EE. UU.',
            'eeuu': '🇺🇸 EE. UU.',
            'australia': '🇦🇺 Australia',
            'venezuela': '🇻🇪 Venezuela',
            'peru': '🇵🇪 Perú',
            'perú': '🇵🇪 Perú',
            'chile': '🇨🇱 Chile',
            'ecuador': '🇪🇨 Ecuador',
            'panama': '🇵🇦 Panamá',
            'panamá': '🇵🇦 Panamá',
            'puerto rico': '🇵🇷 Puerto Rico',
            'brasil': '🇧🇷 Brasil',
            'francia': '🇫🇷 Francia',
            'italia': '🇮🇹 Italia',
            'internacional': '🌎 Internacional'
        };
        if (flagsMap[normalized]) return flagsMap[normalized];
        
        const capitalized = normalized.replace(/\b\w/g, l => l.toUpperCase());
        return `🌍 ${capitalized}`;
    }

    // --- GENERACIÓN AUTOMÁTICA DE PESTAÑAS DE PAÍSES ---
    function renderTabs() {
        if (!directoryTabsContainer) return;

        const uniqueCategories = [];
        stations.forEach(st => {
            const cat = (st.category || 'colombia').trim().toLowerCase();
            if (cat && !uniqueCategories.includes(cat)) {
                uniqueCategories.push(cat);
            }
        });

        if (currentFilter !== 'all' && !uniqueCategories.includes(currentFilter)) {
            currentFilter = 'all';
        }

        directoryTabsContainer.innerHTML = '';

        const allBtn = document.createElement('button');
        allBtn.className = `dir-tab ${currentFilter === 'all' ? 'active' : ''}`;
        allBtn.textContent = 'Todas';
        allBtn.addEventListener('click', () => {
            currentFilter = 'all';
            renderTabs();
            renderCatalog();
        });
        directoryTabsContainer.appendChild(allBtn);

        uniqueCategories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `dir-tab ${currentFilter === cat ? 'active' : ''}`;
            btn.textContent = formatCategoryLabel(cat);
            btn.addEventListener('click', () => {
                currentFilter = cat;
                renderTabs();
                renderCatalog();
            });
            directoryTabsContainer.appendChild(btn);
        });
    }

    // --- VISUALIZADOR ECUALIZADOR MULTIBANDA + PEAK HOLD + 3 PALETAS DINÁMICAS ---
    const canvas = document.getElementById('audioCanvas');
    const canvasCtx = canvas ? canvas.getContext('2d') : null;
    const BAR_COUNT = 32;
    const barLevels = new Array(BAR_COUNT).fill(0.06);
    const peakLevels = new Array(BAR_COUNT).fill(0.06);
    const barPhases = Array.from({ length: BAR_COUNT }, (_, i) => i * 0.73 + (i % 3) * 1.4);

    // 3 paletas curadas: Tricolor Colombia -> Atardecer Neón -> Esmeralda Studio
    const VISUALIZER_PALETTES = [
        {
            base: [252, 209, 22],   // Amarillo Colombia
            mid: [37, 99, 235],     // Azul eléctrico
            peak: [206, 17, 38],    // Rojo Colombia
            glow: 'rgba(252, 209, 22, 0.55)'
        },
        {
            base: [245, 158, 11],   // Ámbar cálido
            mid: [234, 88, 12],     // Naranja vibrante
            peak: [168, 85, 247],   // Violeta neón
            glow: 'rgba(234, 88, 12, 0.55)'
        },
        {
            base: [16, 185, 129],   // Verde esmeralda
            mid: [56, 189, 248],    // Cian estudio
            peak: [252, 209, 22],   // Dorado pico
            glow: 'rgba(56, 189, 248, 0.55)'
        }
    ];

    function lerpChannel(a, b, t) {
        return Math.round(a + (b - a) * t);
    }

    function mixRgb(c1, c2, t) {
        return `rgb(${lerpChannel(c1[0], c2[0], t)}, ${lerpChannel(c1[1], c2[1], t)}, ${lerpChannel(c1[2], c2[2], t)})`;
    }

    function getActivePalette(nowMs) {
        const cycleDuration = 12000; // 12s por paleta
        const fadeDuration = 2200;   // 2.2s de transición suave
        const totalCycles = VISUALIZER_PALETTES.length;
        const pos = (nowMs % (cycleDuration * totalCycles)) / cycleDuration;
        const idx = Math.floor(pos);
        const nextIdx = (idx + 1) % totalCycles;
        const frac = pos - idx;
        const fadeStart = 1 - (fadeDuration / cycleDuration);

        if (frac <= fadeStart) {
            const p = VISUALIZER_PALETTES[idx];
            return {
                base: `rgb(${p.base.join(',')})`,
                mid: `rgb(${p.mid.join(',')})`,
                peak: `rgb(${p.peak.join(',')})`,
                glow: p.glow
            };
        }

        const t = (frac - fadeStart) / (1 - fadeStart);
        const p1 = VISUALIZER_PALETTES[idx];
        const p2 = VISUALIZER_PALETTES[nextIdx];
        return {
            base: mixRgb(p1.base, p2.base, t),
            mid: mixRgb(p1.mid, p2.mid, t),
            peak: mixRgb(p1.peak, p2.peak, t),
            glow: p2.glow
        };
    }

    function drawVisualizer() {
        if (!canvas || !canvasCtx) return;
        if (canvas.width !== canvas.offsetWidth) canvas.width = canvas.offsetWidth;
        if (canvas.height !== canvas.offsetHeight) canvas.height = canvas.offsetHeight;

        const width = canvas.width;
        const height = canvas.height;
        const now = Date.now();
        canvasCtx.clearRect(0, 0, width, height);

        if (isPlaying) {
            const volFactor = Math.max(0.22, parseFloat(volumeSlider.value));
            const palette = getActivePalette(now);

            // Cadencia tipo voz / música (alterna frases y golpes de ritmo)
            const speechEnvelope = 0.55 + 0.45 * Math.sin(now / 410) * Math.cos(now / 175);
            const bassBeat = Math.pow((Math.sin(now / 155) + 1) / 2, 2.2);

            const totalGap = 3 * (BAR_COUNT - 1);
            const barWidth = Math.max(3, (width - 16 - totalGap) / BAR_COUNT);
            let x = 8;

            for (let i = 0; i < BAR_COUNT; i++) {
                const ratio = i / (BAR_COUNT - 1);
                let target;

                if (ratio < 0.28) {
                    // Banda izquierda: Graves / Bombo
                    const subWave = (Math.sin(now / 130 + barPhases[i]) + 1) / 2;
                    target = (0.35 + 0.65 * bassBeat * subWave) * volFactor;
                } else if (ratio < 0.72) {
                    // Banda central: Voces y melodía (picos irregulares)
                    const vocalFast = (Math.sin(now / 85 + barPhases[i] * 1.7) + 1) / 2;
                    const jitter = Math.random() * 0.32;
                    target = (0.18 + 0.78 * speechEnvelope * vocalFast + jitter * speechEnvelope) * volFactor;
                } else {
                    // Banda derecha: Agudos / Brillos
                    const trebleSpark = Math.pow((Math.cos(now / 65 + barPhases[i] * 2.3) + 1) / 2, 1.8);
                    target = (0.1 + 0.62 * trebleSpark + Math.random() * 0.22) * volFactor;
                }

                target = Math.min(0.96, Math.max(0.08, target));

                // Subida rápida, caída con gravedad realista
                if (target > barLevels[i]) {
                    barLevels[i] += (target - barLevels[i]) * 0.55;
                } else {
                    barLevels[i] = Math.max(target, barLevels[i] - 0.035);
                }

                // Pico flotante (Peak Hold)
                if (barLevels[i] >= peakLevels[i]) {
                    peakLevels[i] = barLevels[i];
                } else {
                    peakLevels[i] = Math.max(barLevels[i], peakLevels[i] - 0.012);
                }

                const barHeight = barLevels[i] * (height - 10);
                const yTop = height - 4 - barHeight;

                const gradient = canvasCtx.createLinearGradient(0, height - 4, 0, 4);
                gradient.addColorStop(0, palette.base);
                gradient.addColorStop(0.62, palette.mid);
                gradient.addColorStop(1, palette.peak);

                canvasCtx.fillStyle = gradient;
                canvasCtx.shadowBlur = 8;
                canvasCtx.shadowColor = palette.glow;
                canvasCtx.fillRect(x, yTop, barWidth, barHeight);

                // Dibujar indicador Peak Hold encima de la barra
                const peakY = Math.max(3, height - 4 - peakLevels[i] * (height - 10) - 3);
                canvasCtx.fillStyle = palette.peak;
                canvasCtx.shadowBlur = 4;
                canvasCtx.fillRect(x, peakY, barWidth, 2);

                x += barWidth + 3;
            }
        } else if (isConnecting) {
            const pulse = (Math.sin(now / 220) + 1) / 2;
            
            canvasCtx.fillStyle = `rgba(56, 189, 248, ${0.12 + pulse * 0.2})`;
            canvasCtx.shadowBlur = 0;
            canvasCtx.fillRect(0, height / 2 - 1, width, 2);

            canvasCtx.font = "600 13px 'Poppins', sans-serif";
            canvasCtx.fillStyle = `rgba(252, 209, 22, ${0.65 + pulse * 0.35})`;
            canvasCtx.textAlign = "center";
            canvasCtx.textBaseline = "middle";
            canvasCtx.shadowBlur = 8;
            canvasCtx.shadowColor = "rgba(252, 209, 22, 0.35)";
            canvasCtx.fillText("Estableciendo conexión...", width / 2, height / 2);
        } else {
            // Modo Standby elegante: dial base con escáner dorado suave
            canvasCtx.fillStyle = 'rgba(42, 59, 92, 0.65)';
            canvasCtx.shadowBlur = 0;
            canvasCtx.fillRect(12, height / 2 - 1, width - 24, 2);

            const scanNorm = (Math.sin(now / 950) + 1) / 2;
            const scanX = 16 + scanNorm * (width - 32);
            const scanGrad = canvasCtx.createRadialGradient(scanX, height / 2, 1, scanX, height / 2, 46);
            scanGrad.addColorStop(0, 'rgba(252, 209, 22, 0.9)');
            scanGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.35)');
            scanGrad.addColorStop(1, 'rgba(252, 209, 22, 0)');

            canvasCtx.fillStyle = scanGrad;
            canvasCtx.fillRect(scanX - 46, height / 2 - 2, 92, 4);
        }
        requestAnimationFrame(drawVisualizer);
    }

    if (canvas) {
        drawVisualizer();
    }

    // --- LÓGICA DE INSTALACIÓN PWA ---
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installAppBtn) installAppBtn.classList.remove('hidden');
    });

    if (installAppBtn) {
        installAppBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                installAppBtn.classList.add('hidden');
            }
            deferredPrompt = null;
        });
    }

    window.addEventListener('appinstalled', () => {
        if (installAppBtn) installAppBtn.classList.add('hidden');
    });

    // --- MODALES DE SUGERENCIAS Y APOYO ---
    if (openSuggestModalBtn && suggestStationModal) {
        openSuggestModalBtn.addEventListener('click', () => {
            suggestStationModal.classList.remove('hidden');
        });
    }
    if (closeSuggestModalBtn && suggestStationModal) {
        closeSuggestModalBtn.addEventListener('click', () => {
            suggestStationModal.classList.add('hidden');
        });
    }

    if (openSupportModalBtn && supportProjectModal) {
        openSupportModalBtn.addEventListener('click', () => {
            supportProjectModal.classList.remove('hidden');
        });
    }
    if (closeSupportModalBtn && supportProjectModal) {
        closeSupportModalBtn.addEventListener('click', () => {
            supportProjectModal.classList.add('hidden');
        });
    }

    if (copyBrebKeyBtn && brebKeyText) {
        copyBrebKeyBtn.addEventListener('click', async () => {
            const keyVal = brebKeyText.textContent.trim();
            try {
                await navigator.clipboard.writeText(keyVal);
                copyBrebKeyBtn.classList.add('copied');
                copyBrebKeyBtn.innerHTML = '<i class="fa-solid fa-check"></i> ¡Copiada!';
                setTimeout(() => {
                    copyBrebKeyBtn.classList.remove('copied');
                    copyBrebKeyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copiar llave';
                }, 2500);
            } catch (err) {
                alert(`Llave Bre-B / Nequi: ${keyVal}`);
            }
        });
    }

    // --- LÓGICA DEL CENTRO DE AYUDA ---
    if (openHelpModalBtn) {
        openHelpModalBtn.addEventListener('click', () => {
            if (helpDashboardModal) {
                helpDashboardModal.classList.remove('hidden');
                switchDeviceTab('iphone');
            }
        });
    }

    if (closeHelpDashBtn) {
        closeHelpDashBtn.addEventListener('click', () => {
            if (helpDashboardModal) helpDashboardModal.classList.add('hidden');
        });
    }

    function switchDeviceTab(device) {
        deviceTabs.forEach(t => t.classList.remove('active'));
        instrPanes.forEach(p => p.classList.remove('active'));
        
        const selectedTab = document.querySelector(`.device-tab[data-device="${device}"]`);
        const selectedPane = document.getElementById(`instr-${device}`);
        
        if (selectedTab) selectedTab.classList.add('active');
        if (selectedPane) selectedPane.classList.add('active');
    }

    deviceTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const device = e.currentTarget.getAttribute('data-device');
            switchDeviceTab(device);
        });
    });

    // --- COMPARTIR APP ---
    function triggerShare() {
        if (navigator.share) {
            navigator.share({
                title: 'Sol Digital Radio',
                text: '¡Escucha las mejores emisoras en Sol Digital Radio!',
                url: window.location.href
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('¡Enlace copiado al portapapeles!');
        }
    }

    if (shareAppBtn) shareAppBtn.addEventListener('click', triggerShare);
    if (shareAppBtnInternal) shareAppBtnInternal.addEventListener('click', triggerShare);

    // --- GESTIÓN DE EMISORAS Y CATÁLOGO ---
    function renderCatalog() {
        stationsCatalogGrid.innerHTML = '';
        stations.forEach((station, index) => {
            const stationCat = (station.category || 'colombia').trim().toLowerCase();
            if (currentFilter !== 'all' && stationCat !== currentFilter) return;

            const card = document.createElement('div');
            card.className = `station-card-item ${index === activeStationIndex ? 'active' : ''}`;
            card.innerHTML = `
                <div class="station-card-thumb">
                    <img src="${station.logo || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80'}" alt="${station.name}">
                </div>
                <div class="station-card-title">${station.name}</div>
                <div class="station-card-genre">${station.genre || 'General'}</div>
            `;

            card.addEventListener('click', () => {
                activeStationIndex = index;
                updateActiveStation();
                startPlayback();
            });

            stationsCatalogGrid.appendChild(card);
        });
    }

    function updateActiveStation() {
        const station = stations[activeStationIndex];
        if (!station) return;

        currentTrackTitle.textContent = station.name;
        currentTrackCategory.textContent = `Nacionalidad: ${(station.category || 'Colombia').toUpperCase()}`;
        currentGenreBadge.textContent = station.genre || 'General';
        stationLogoImg.src = station.logo || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80';
        
        renderCatalog();
        updateMediaSession();
    }

    function renderAdminList() {
        adminStationsList.innerHTML = '';
        stations.forEach((station, index) => {
            const row = document.createElement('div');
            row.className = 'admin-station-row';
            row.innerHTML = `
                <div class="admin-station-row-top">
                    <span class="admin-station-name">ID: ${index + 1} - ${station.name}</span>
                    <button class="btn-danger delete-btn" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                </div>
                <div class="form-group" style="margin-bottom:4px;">
                    <label>Nombre</label>
                    <input type="text" class="edit-name" data-index="${index}" value="${station.name}">
                </div>
                <div class="admin-station-inputs">
                    <div class="form-group" style="margin-bottom:4px;">
                        <label>País / Nacionalidad</label>
                        <input type="text" class="edit-cat" list="countriesList" data-index="${index}" value="${station.category || ''}">
                    </div>
                    <div class="form-group" style="margin-bottom:4px;">
                        <label>Género</label>
                        <input type="text" class="edit-genre" data-index="${index}" value="${station.genre || ''}">
                    </div>
                </div>
                <div class="form-group" style="margin-bottom:4px;">
                    <label>Enlace Stream URL</label>
                    <input type="url" class="edit-url" data-index="${index}" value="${station.url}">
                </div>
                <div class="form-group" style="margin-bottom:4px;">
                    <label>Portada URL</label>
                    <input type="url" class="edit-logo" data-index="${index}" value="${station.logo || ''}">
                </div>
                <button class="btn-primary save-station-btn" data-index="${index}"><i class="fa-solid fa-floppy-disk"></i> Guardar</button>
            `;
            adminStationsList.appendChild(row);
        });

        adminStationsList.querySelectorAll('.save-station-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                stations[idx].name = adminStationsList.querySelector(`.edit-name[data-index="${idx}"]`).value.trim();
                stations[idx].category = adminStationsList.querySelector(`.edit-cat[data-index="${idx}"]`).value.trim().toLowerCase() || 'colombia';
                stations[idx].genre = adminStationsList.querySelector(`.edit-genre[data-index="${idx}"]`).value.trim();
                stations[idx].url = adminStationsList.querySelector(`.edit-url[data-index="${idx}"]`).value.trim();
                stations[idx].logo = adminStationsList.querySelector(`.edit-logo[data-index="${idx}"]`).value.trim();

                localStorage.setItem(CATALOG_VERSION, JSON.stringify(stations));
                renderTabs();
                renderCatalog();
                updateActiveStation();
                alert('¡Radio actualizada con éxito!');
            });
        });

        adminStationsList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.getAttribute('data-index');
                if (confirm(`¿Eliminar la radio "${stations[idx].name}"?`)) {
                    stations.splice(idx, 1);
                    if (activeStationIndex >= stations.length) {
                        activeStationIndex = Math.max(0, stations.length - 1);
                    }
                    localStorage.setItem(CATALOG_VERSION, JSON.stringify(stations));
                    renderTabs();
                    renderCatalog();
                    updateActiveStation();
                    renderAdminList();
                }
            });
        });
    }

    openAdminModalBtn.addEventListener('click', () => {
        adminPasswordInput.value = '';
        adminPasswordModal.classList.remove('hidden');
    });

    cancelPasswordBtn.addEventListener('click', () => {
        adminPasswordModal.classList.add('hidden');
    });

    submitPasswordBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === 'Solradio2026.') {
            adminPasswordModal.classList.add('hidden');
            renderAdminList();
            adminDashboardModal.classList.remove('hidden');
        } else {
            alert('Contraseña incorrecta.');
        }
    });

    closeDashboardBtn.addEventListener('click', () => {
        adminDashboardModal.classList.add('hidden');
    });

    downloadIndexBtn.addEventListener('click', () => {
        adminDashboardModal.classList.add('hidden');
        adminPasswordModal.classList.add('hidden');
        adminStationsList.innerHTML = ''; 

        const htmlContent = document.documentElement.outerHTML;
        renderAdminList();

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        alert('¡Archivo index.html descargado limpio y listo para GitHub!');
    });

    addStationBtn.addEventListener('click', () => {
        const name = inputStationName.value.trim();
        const category = inputStationCategory.value.trim().toLowerCase() || 'colombia';
        const genre = inputStationGenre.value.trim();
        const url = inputStreamUrl.value.trim();
        const logo = inputStationLogo.value.trim();

        if (!name || !url) {
            alert('Por favor completa al menos el nombre y la URL del stream.');
            return;
        }

        stations.push({
            name,
            category,
            genre: genre || 'General',
            url,
            logo: logo || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80'
        });

        localStorage.setItem(CATALOG_VERSION, JSON.stringify(stations));
        activeStationIndex = stations.length - 1;
        
        inputStationName.value = '';
        inputStationCategory.value = '';
        inputStationGenre.value = '';
        inputStreamUrl.value = '';
        inputStationLogo.value = '';

        renderTabs();
        renderCatalog();
        updateActiveStation();
        renderAdminList();
        alert('¡Radio agregada con éxito!');
    });

    playPauseBtn.addEventListener('click', () => {
        if (!isPlaying && !isConnecting) {
            startPlayback();
        } else {
            stopPlayback();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (stations.length === 0) return;
        activeStationIndex = (activeStationIndex + 1) % stations.length;
        updateActiveStation();
        startPlayback();
    });

    prevBtn.addEventListener('click', () => {
        if (stations.length === 0) return;
        activeStationIndex = (activeStationIndex - 1 + stations.length) % stations.length;
        updateActiveStation();
        startPlayback();
    });

    audioStream.addEventListener('playing', () => {
        isManualStop = false;
        isConnecting = false;
        isPlaying = true;
        playIcon.className = 'fa-solid fa-pause';
        stationCoverFrame.classList.add('playing');
        statusText.textContent = 'En Sintonía';
        serverStatusIndicator.style.borderColor = '#22c55e';
        liveBadgeIndicator.classList.add('active');
        updateMediaSession();
    });

    audioStream.addEventListener('waiting', () => {
        if (!audioStream.paused && !isManualStop) {
            isConnecting = true;
            isPlaying = false;
            statusText.textContent = 'Conectando...';
            liveBadgeIndicator.classList.remove('active');
            updateMediaSession();
        }
    });

    audioStream.addEventListener('pause', () => {
        if (!isConnecting) {
            isPlaying = false;
            playIcon.className = 'fa-solid fa-play';
            stationCoverFrame.classList.remove('playing');
            liveBadgeIndicator.classList.remove('active');
            if (isManualStop) {
                statusText.textContent = 'En Pausa';
            }
            updateMediaSession();
        }
    });

    audioStream.addEventListener('error', () => {
        isConnecting = false;
        isPlaying = false;
        statusText.textContent = 'Error de stream';
        serverStatusIndicator.style.borderColor = '#ef4444';
        playIcon.className = 'fa-solid fa-play';
        stationCoverFrame.classList.remove('playing');
        liveBadgeIndicator.classList.remove('active');
        updateMediaSession();
    });

    function startPlayback() {
        const station = stations[activeStationIndex];
        if (!station) return;

        isManualStop = false;
        isConnecting = true;
        isPlaying = false;
        playIcon.className = 'fa-solid fa-pause';
        statusText.textContent = 'Conectando...';
        stationCoverFrame.classList.remove('playing');
        liveBadgeIndicator.classList.remove('active');
        updateMediaSession();

        audioStream.volume = volumeSlider.value;
        if (audioStream.src !== station.url) {
            audioStream.src = station.url;
            audioStream.load();
        }

        audioStream.play().catch(err => {
            console.error("Error al reproducir:", err);
            isConnecting = false;
            isPlaying = false;
            statusText.textContent = 'Error de stream';
            serverStatusIndicator.style.borderColor = '#ef4444';
            playIcon.className = 'fa-solid fa-play';
            stationCoverFrame.classList.remove('playing');
            liveBadgeIndicator.classList.remove('active');
            updateMediaSession();
        });
    }

    function stopPlayback() {
        isManualStop = true;
        isConnecting = false;
        isPlaying = false;
        audioStream.pause();
        playIcon.className = 'fa-solid fa-play';
        stationCoverFrame.classList.remove('playing');
        statusText.textContent = 'En Pausa';
        liveBadgeIndicator.classList.remove('active');
        updateMediaSession();
    }

    // --- GENERADOR DE CARÁTULA DE MARCA (SOL DIGITAL RADIO + RECEPTOR) ---
    function extractStationDial(stationName) {
        if (!stationName) return null;
        const match = stationName.match(/\b(\d{2,3}\.\d{1,2})\b/);
        return match ? match[1] : null;
    }

    function drawRoundRectPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function buildBrandedRadioArtwork(station, logoImage) {
        const offCanvas = document.createElement('canvas');
        offCanvas.width = 800;
        offCanvas.height = 600;
        const ctx = offCanvas.getContext('2d');

        const bgGrad = ctx.createRadialGradient(470, 265, 50, 440, 300, 540);
        bgGrad.addColorStop(0, '#162440');
        bgGrad.addColorStop(1, '#080e1c');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 800, 600);

        function drawSunMotif(cx, cy, radius, rayLen, rays) {
            ctx.save();
            ctx.translate(cx, cy);
            for (let i = 0; i < rays; i++) {
                const angle = (i * Math.PI * 2) / rays;
                ctx.save();
                ctx.rotate(angle);
                const rayGrad = ctx.createLinearGradient(0, -radius, 0, -radius - rayLen);
                rayGrad.addColorStop(0, '#eab308');
                rayGrad.addColorStop(1, 'rgba(234, 179, 8, 0.15)');
                ctx.fillStyle = rayGrad;
                ctx.beginPath();
                ctx.moveTo(-6, -radius + 2);
                ctx.lineTo(0, -radius - rayLen);
                ctx.lineTo(6, -radius + 2);
                ctx.closePath();
                ctx.fill();
                ctx.restore();
            }
            const sunCore = ctx.createRadialGradient(0, 0, 10, 0, 0, radius);
            sunCore.addColorStop(0, '#fde047');
            sunCore.addColorStop(0.7, '#ca8a04');
            sunCore.addColorStop(1, '#854d0e');
            ctx.fillStyle = sunCore;
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        drawSunMotif(0, 0, 66, 50, 24);
        drawSunMotif(800, 0, 66, 50, 24);
        drawSunMotif(0, 520, 66, 50, 24);
        drawSunMotif(800, 520, 66, 50, 24);
        drawSunMotif(470, 265, 114, 70, 32);

        const ox = 82;

        ctx.save();
        const antGrad = ctx.createLinearGradient(230 + ox, 82, 540 + ox, 155);
        antGrad.addColorStop(0, '#f8fafc');
        antGrad.addColorStop(0.5, '#94a3b8');
        antGrad.addColorStop(1, '#475569');
        ctx.strokeStyle = antGrad;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(540 + ox, 155);
        ctx.lineTo(235 + ox, 84);
        ctx.stroke();

        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(232 + ox, 83, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const dialGrad = ctx.createLinearGradient(640 + ox, 215, 675 + ox, 290);
        dialGrad.addColorStop(0, '#d4af37');
        dialGrad.addColorStop(0.5, '#785a28');
        dialGrad.addColorStop(1, '#fde047');
        ctx.fillStyle = dialGrad;
        drawRoundRectPath(ctx, 636 + ox, 212, 34, 78, 8);
        ctx.fill();
        ctx.strokeStyle = '#3f2e10';
        ctx.lineWidth = 2;
        for (let ry = 220; ry <= 282; ry += 7) {
            ctx.beginPath();
            ctx.moveTo(644 + ox, ry);
            ctx.lineTo(668 + ox, ry);
            ctx.stroke();
        }

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        const bodyGrad = ctx.createLinearGradient(160 + ox, 150, 640 + ox, 440);
        bodyGrad.addColorStop(0, '#1e355d');
        bodyGrad.addColorStop(0.5, '#132442');
        bodyGrad.addColorStop(1, '#0c182e');
        ctx.fillStyle = bodyGrad;
        drawRoundRectPath(ctx, 160 + ox, 150, 480, 290, 22);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 5;
        drawRoundRectPath(ctx, 160 + ox, 150, 480, 290, 22);
        ctx.stroke();

        const innerPanelGrad = ctx.createLinearGradient(174 + ox, 192, 626 + ox, 428);
        innerPanelGrad.addColorStop(0, '#cbd5e1');
        innerPanelGrad.addColorStop(0.5, '#94a3b8');
        innerPanelGrad.addColorStop(1, '#64748b');
        ctx.fillStyle = innerPanelGrad;
        drawRoundRectPath(ctx, 174 + ox, 192, 452, 236, 14);
        ctx.fill();

        const topLabels = ['POWER', 'FM', 'AM', 'SCAN'];
        topLabels.forEach((lbl, idx) => {
            const bx = 456 + ox + idx * 42;
            const by = 172;
            ctx.fillStyle = '#e2e8f0';
            ctx.font = 'bold 9px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(lbl, bx + 16, by - 4);

            ctx.fillStyle = '#334155';
            drawRoundRectPath(ctx, bx, by, 32, 12, 3);
            ctx.fill();
            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 1;
            ctx.stroke();
        });

        const winX = 188 + ox, winY = 206, winW = 248, winH = 208;
        ctx.fillStyle = '#090d16';
        drawRoundRectPath(ctx, winX, winY, winW, winH, 12);
        ctx.fill();

        ctx.save();
        drawRoundRectPath(ctx, winX + 4, winY + 4, winW - 8, winH - 8, 9);
        ctx.clip();

        if (logoImage) {
            ctx.filter = 'blur(12px) brightness(0.45)';
            ctx.drawImage(logoImage, winX, winY, winW, winH);
            ctx.filter = 'none';

            const scale = Math.min((winW - 18) / logoImage.width, (winH - 18) / logoImage.height);
            const drawW = logoImage.width * scale;
            const drawH = logoImage.height * scale;
            const drawX = winX + (winW - drawW) / 2;
            const drawY = winY + (winH - drawH) / 2;
            ctx.drawImage(logoImage, drawX, drawY, drawW, drawH);
        } else {
            const fallbackGrad = ctx.createLinearGradient(winX, winY, winX + winW, winY + winH);
            fallbackGrad.addColorStop(0, '#1e293b');
            fallbackGrad.addColorStop(1, '#0f172a');
            ctx.fillStyle = fallbackGrad;
            ctx.fillRect(winX, winY, winW, winH);

            ctx.fillStyle = '#eab308';
            ctx.beginPath();
            ctx.arc(winX + winW / 2, winY + winH / 2 - 12, 32, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#f8fafc';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(station.name.slice(0, 22), winX + winW / 2, winY + winH / 2 + 44);
        }
        ctx.restore();

        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 3;
        drawRoundRectPath(ctx, winX, winY, winW, winH, 12);
        ctx.stroke();

        const scrX = 450 + ox, scrY = 206, scrW = 162, scrH = 74;
        const scrGrad = ctx.createLinearGradient(scrX, scrY, scrX, scrY + scrH);
        scrGrad.addColorStop(0, '#ff8c00');
        scrGrad.addColorStop(1, '#ea580c');
        ctx.fillStyle = scrGrad;
        drawRoundRectPath(ctx, scrX, scrY, scrW, scrH, 8);
        ctx.fill();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.stroke();

        const dialNum = extractStationDial(station.name);
        ctx.fillStyle = '#1c1917';
        if (dialNum) {
            ctx.font = 'bold 12px monospace';
            ctx.textAlign = 'left';
            ctx.fillText('FM', scrX + 10, scrY + 18);

            ctx.font = 'bold 36px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(dialNum, scrX + scrW / 2 - 6, scrY + 54);

            ctx.font = 'bold 11px monospace';
            ctx.textAlign = 'right';
            ctx.fillText('MHz', scrX + scrW - 8, scrY + 64);
        } else {
            ctx.font = 'bold 30px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('ON AIR', scrX + scrW / 2, scrY + 50);
        }

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRESET TUNING', scrX + scrW / 2, 294);

        const row1 = ['1', '2', '3', '4', '5', 'SLEEP'];
        const row2 = ['6', '7', '8', '9', '10', 'SAVE'];
        const btnW = 24, btnH = 14, gap = 3;

        row1.forEach((txt, i) => {
            const px = scrX + i * (btnW + gap);
            const py = 300;
            ctx.fillStyle = '#1e293b';
            drawRoundRectPath(ctx, px, py, btnW, btnH, 3);
            ctx.fill();
            ctx.fillStyle = '#f8fafc';
            ctx.font = txt.length > 2 ? 'bold 6px sans-serif' : 'bold 8px sans-serif';
            ctx.fillText(txt, px + btnW / 2, py + 10);
        });

        row2.forEach((txt, i) => {
            const px = scrX + i * (btnW + gap);
            const py = 319;
            ctx.fillStyle = '#1e293b';
            drawRoundRectPath(ctx, px, py, btnW, btnH, 3);
            ctx.fill();
            ctx.fillStyle = '#f8fafc';
            ctx.font = txt.length > 2 ? 'bold 6px sans-serif' : 'bold 8px sans-serif';
            ctx.fillText(txt, px + btnW / 2, py + 10);
        });

        function drawKnob(kx, ky, label) {
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.arc(kx, ky, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#d4af37';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            const kGrad = ctx.createRadialGradient(kx - 4, ky - 4, 2, kx, ky, 15);
            kGrad.addColorStop(0, '#f8fafc');
            kGrad.addColorStop(1, '#475569');
            ctx.fillStyle = kGrad;
            ctx.beginPath();
            ctx.arc(kx, ky, 14, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, kx, ky + 32);
        }

        drawKnob(488 + ox, 375, 'VOL');
        drawKnob(574 + ox, 375, 'TONE');

        const leftScrim = ctx.createLinearGradient(0, 0, 310, 0);
        leftScrim.addColorStop(0, 'rgba(7, 13, 25, 0.88)');
        leftScrim.addColorStop(0.65, 'rgba(7, 13, 25, 0.45)');
        leftScrim.addColorStop(1, 'rgba(7, 13, 25, 0)');
        ctx.fillStyle = leftScrim;
        ctx.fillRect(0, 0, 310, 520);

        ctx.fillStyle = '#070d19';
        ctx.fillRect(0, 520, 800, 80);

        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 520);
        ctx.lineTo(800, 520);
        ctx.stroke();

        ctx.fillStyle = '#f3d06b';
        ctx.font = '600 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Sol Digital Radio - Rocola Digital', 400, 568);

        return offCanvas.toDataURL('image/png');
    }

    // --- CONTROLES EN SEGUNDO PLANO (NOTIFICACIONES / PANTALLA DE BLOQUEO) ---
    let artworkRenderToken = 0;
    let lastCachedArtwork = null;
    let lastCachedStationUrl = null;

    function applyMediaSessionMetadata(station, artworkSrc) {
        if (!('mediaSession' in navigator)) return;

        navigator.mediaSession.metadata = new MediaMetadata({
            title: station.name,
            artist: 'Sol Digital Radio - Rocola Digital',
            album: 'Sol Digital Radio',
            artwork: [
                { src: artworkSrc, sizes: '800x600', type: 'image/png' }
            ]
        });

        navigator.mediaSession.playbackState = (isPlaying || isConnecting) ? 'playing' : 'paused';
    }

    function updateMediaSession() {
        if (!('mediaSession' in navigator)) return;

        const station = stations[activeStationIndex];
        if (!station) return;

        if (lastCachedStationUrl === station.url && lastCachedArtwork) {
            applyMediaSessionMetadata(station, lastCachedArtwork);
            return;
        }

        const currentToken = ++artworkRenderToken;

        const initialArtwork = buildBrandedRadioArtwork(station, null);
        lastCachedStationUrl = station.url;
        lastCachedArtwork = initialArtwork;
        applyMediaSessionMetadata(station, initialArtwork);

        if (station.logo) {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                if (currentToken !== artworkRenderToken) return;
                try {
                    const composedArtwork = buildBrandedRadioArtwork(station, img);
                    lastCachedStationUrl = station.url;
                    lastCachedArtwork = composedArtwork;
                    applyMediaSessionMetadata(station, composedArtwork);
                } catch (e) {
                    // Mantiene el diseño base si hay restricción CORS
                }
            };
            img.src = station.logo;
        }
    }

    if ('mediaSession' in navigator) {
        navigator.mediaSession.setActionHandler('play', () => {
            if (!isPlaying && !isConnecting) {
                startPlayback();
            }
        });

        navigator.mediaSession.setActionHandler('pause', () => {
            stopPlayback();
        });

        navigator.mediaSession.setActionHandler('stop', () => {
            stopPlayback();
        });

        navigator.mediaSession.setActionHandler('previoustrack', () => {
            if (stations.length === 0) return;
            activeStationIndex = (activeStationIndex - 1 + stations.length) % stations.length;
            updateActiveStation();
            startPlayback();
        });

        navigator.mediaSession.setActionHandler('nexttrack', () => {
            if (stations.length === 0) return;
            activeStationIndex = (activeStationIndex + 1) % stations.length;
            updateActiveStation();
            startPlayback();
        });
    }

    volumeSlider.addEventListener('input', (e) => {
        audioStream.volume = e.target.value;
    });

    renderTabs();
    renderCatalog();
    updateActiveStation();

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
});
