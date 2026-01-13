document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const downloadValue = document.getElementById('download-value');
    const uploadValue = document.getElementById('upload-value');
    const pingValue = document.getElementById('ping-value');
    const jitterValue = document.getElementById('jitter-value');
    const serverValue = document.getElementById('server-value');

    let speedtest = new Speedtest();
    let previousDownload = 0;
    let previousUpload = 0;

    const animateValue = (obj, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = progress * (end - start) + start;
            obj.textContent = value.toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    speedtest.onupdate = (data) => {
        if (data.testState === 1) { // Download test
            const currentDownload = parseFloat(data.dlStatus);
            if (!isNaN(currentDownload)) {
                animateValue(downloadValue, previousDownload, currentDownload, 200);
                previousDownload = currentDownload;
            }
        } else if (data.testState === 3) { // Upload test
            const currentUpload = parseFloat(data.ulStatus);
            if (!isNaN(currentUpload)) {
                animateValue(uploadValue, previousUpload, currentUpload, 200);
                previousUpload = currentUpload;
            }
        }
        pingValue.textContent = data.pingStatus;
        jitterValue.textContent = data.jitterStatus;
        // Server info is not directly available in this library's basic setup
        // It requires a server with getIP.php to return more details.
        if (data.clientIp) {
            serverValue.textContent = data.clientIp;
        }
    };

    speedtest.onend = (aborted) => {
        startBtn.disabled = false;
        startBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="48" height="48">
                <path d="M8 5v14l11-7z"/>
            </svg>
        `;
        if (aborted) {
            console.log("Test aborted");
        }
        // Ensure final values are set without animation
        downloadValue.textContent = parseFloat(speedtest._prevData.dlStatus).toFixed(2);
        uploadValue.textContent = parseFloat(speedtest._prevData.ulStatus).toFixed(2);
    };

    const runSpeedTest = () => {
        startBtn.disabled = true;
        startBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="48" height="48" class="running">
                <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="none" />
            </svg>
        `;
        previousDownload = 0;
        previousUpload = 0;
        downloadValue.textContent = '0';
        uploadValue.textContent = '0';
        pingValue.textContent = '--';
        jitterValue.textContent = '--';
        serverValue.textContent = '--';
        speedtest.start();
    };

    startBtn.addEventListener('click', runSpeedTest);
});
