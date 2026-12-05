const loader = document.getElementById("loader");
const percentage = document.getElementById("percentage");
const duration = 3000;
const startTime = performance.now();

function updateProgress(now) {
    const elapsed = Math.min((now - startTime) / duration, 1);
    // Ease the number so the percentage increases smoothly.
    const easedProgress = 1 - Math.pow(1 - elapsed, 3);
    const progress = Math.round(easedProgress * 100);

    percentage.textContent = progress + "%";
    loader.setAttribute("aria-valuenow", progress);

    if (elapsed < 1) {
        requestAnimationFrame(updateProgress);
    } else {
        // Briefly show 100% before sliding the loading screen away.
        setTimeout(function () {
            loader.classList.add("hide");
        }, 300);
    }
}

requestAnimationFrame(updateProgress);