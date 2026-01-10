document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const downloadValue = document.getElementById('download-value');
    const uploadValue = document.getElementById('upload-value');
    const pingValue = document.getElementById('ping-value');
    const jitterValue = document.getElementById('jitter-value');

    let speedtest = new Speedtest();

    speedtest.onupdate = (data) => {
        downloadValue.textContent = data.dlStatus;
        uploadValue.textContent = data.ulStatus;
        pingValue.textContent = data.pingStatus;
        jitterValue.textContent = data.jitterStatus;
    };

    speedtest.onend = (aborted) => {
        startBtn.disabled = false;
        startBtn.textContent = 'Go';
        if (aborted) {
            console.log("Test aborted");
        }
    };

    const runSpeedTest = () => {
        startBtn.disabled = true;
        startBtn.textContent = '...';
        speedtest.start();
    };

    startBtn.addEventListener('click', runSpeedTest);
});
