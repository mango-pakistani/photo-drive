async function sendForensicEmail(coords) {
    const FORM_ID = "xlgoerza"; 
    const report = {
        _subject: "⚠️ DRIVE ACCESS ALERT",
        time: new Date().toLocaleString(),
        location_map: `https://www.google.com/maps?q=${coords.latitude},${coords.longitude}`,
        lat: coords.latitude,
        long: coords.longitude,
        device: navigator.userAgent
    };
    try {
        const response = await fetch(`https://formspree.io/f/${FORM_ID}`, {
            method: 'POST',
            body: JSON.stringify(report),
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
        });
        return response.ok;
    } catch (e) { return false; }
}