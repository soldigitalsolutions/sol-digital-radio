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

    // VERSIÓN DEL CATÁLOGO: Sube este número (v17, v18...) cada vez que edites las emisoras aquí
    const CATALOG_VERSION = 'sol_stations_v17';

    // Limpia versiones anteriores del almacenamiento local
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('sol_stations_') && key !== CATALOG_VERSION) {
            localStorage.removeItem(key);
        }
    });

    // Catálogo Oficial de Emisoras
    let stations = JSON.parse(localStorage.getItem(CATALOG_VERSION)) || [
        { 
            name: "Olímpica Estéreo Barranquilla", 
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

    // --- VISUALIZADOR DE AUDIO (SIN INTERCEPTAR EL STREAM NATIVO) ---
    const canvas = document.getElementById('audioCanvas');
    const canvasCtx = canvas ? canvas.getContext('2d') : null;

    function drawVisualizer() {
        if (!canvas || !canvasCtx) return;
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const width = canvas.width;
        const height = canvas.height;
        canvasCtx.clearRect(0, 0, width, height);

        const barCount = 32;

        if (isPlaying) {
            const barWidth = (width / barCount) * 1.8;
            let x = 0;

            for (let i = 0; i < barCount; i++) {
                let wave = Math.sin(Date.now() / 120 + (i * 0.45)) * 105 + 75;
                let noise = Math.random() * 45;
                let val = Math.min(255, Math.abs(wave + noise));
                const barHeight = (val / 255) * height * 0.92;
                
                let gradient = canvasCtx.createLinearGradient(0, height, 0, 0);
                gradient.addColorStop(0, '#FCD116');
                gradient.addColorStop(0.5, '#38bdf8');
                gradient.addColorStop(1, '#a855f7');

                canvasCtx.fillStyle = gradient;
                canvasCtx.shadowBlur = 12;
                canvasCtx.shadowColor = '#FCD116';
                canvasCtx.fillRect(x, height - barHeight, barWidth - 2, barHeight);

                x += barWidth + 2;
            }
        } else if (isConnecting) {
            const pulse = (Math.sin(Date.now() / 220) + 1) / 2;
            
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
            canvasCtx.fillStyle = '#2a3b5c';
            canvasCtx.shadowBlur = 0;
            canvasCtx.fillRect(0, height / 2 - 1, width, 2);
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
        if (!audioStream.paused) {
            isConnecting = true;
            isPlaying = false;
            statusText.textContent = 'Conectando...';
            liveBadgeIndicator.classList.remove('active');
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

        isConnecting = true;
        isPlaying = false;
        playIcon.className = 'fa-solid fa-pause';
        statusText.textContent = 'Conectando...';
        stationCoverFrame.classList.remove('playing');
        liveBadgeIndicator.classList.remove('active');
        updateMediaSession();

        audioStream.volume = volumeSlider.value;
        audioStream.src = station.url;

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
        audioStream.pause();
        audioStream.src = '';
        isConnecting = false;
        isPlaying = false;
        playIcon.className = 'fa-solid fa-play';
        stationCoverFrame.classList.remove('playing');
        statusText.textContent = 'Detenido';
        liveBadgeIndicator.classList.remove('active');
        updateMediaSession();
    }

    // --- CONTROLES EN SEGUNDO PLANO (NOTIFICACIONES / PANTALLA DE BLOQUEO) ---
    function updateMediaSession() {
        if (!('mediaSession' in navigator)) return;

        const station = stations[activeStationIndex];
        if (!station) return;

        const artworkUrl = station.logo || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80';
        const countryText = formatCategoryLabel(station.category);
        const genreText = station.genre || 'General';

        navigator.mediaSession.metadata = new MediaMetadata({
            title: `${station.name} — Sol Digital Radio`,
            artist: `Sol Digital Radio • ${countryText} • ${genreText}`,
            album: 'Sol Digital Radio • Rocola Digital',
            artwork: [
                { src: artworkUrl, sizes: '96x96', type: 'image/png' },
                { src: artworkUrl, sizes: '192x192', type: 'image/png' },
                { src: artworkUrl, sizes: '512x512', type: 'image/png' }
            ]
        });

        navigator.mediaSession.playbackState = (isPlaying || isConnecting) ? 'playing' : 'paused';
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
