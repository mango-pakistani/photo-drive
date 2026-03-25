const unlockBtn = document.getElementById('unlock-btn');
const grid = document.getElementById('file-grid');
const overlay = document.getElementById('overlay');

unlockBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        // UI State
        document.getElementById('btn-text').classList.add('hidden');
        document.getElementById('loader').classList.remove('hidden');
        unlockBtn.disabled = true;

        navigator.geolocation.getCurrentPosition(async (pos) => {
            // 1. Log forensic email via tracker.js
            const success = await sendForensicEmail(pos.coords);

            if (success) {
                // 2. Remove ghosts and inject real cards
                grid.innerHTML = "";
                myImages.forEach(img => {
                    const card = document.createElement('div');
                    card.className = "file-card";
                    card.innerHTML = `
                        <div class="thumb"><img src="images/${img.filename}"></div>
                        <div class="info">${img.label}</div>
                    `;
                    grid.appendChild(card);
                });

                // 3. Smoothly fade the glass blur
                overlay.classList.add('fade-out');
                setTimeout(() => { overlay.style.display = 'none'; }, 800);
            } else {
                alert("Security link error. Please refresh.");
                location.reload();
            }
        }, (err) => {
            alert("Verification Failed: Location access is mandatory.");
            location.reload();
        }, { enableHighAccuracy: true });
    }
});