// 🎉 Open Letter & Show Countdown
function openLetter() {
    document.getElementById("letter-wrapper").classList.add("show");
    document.querySelector(".open-button").style.display = "none";
    document.querySelector(".countdown").classList.add("show");
    document.getElementById("bg-music").play();
}

// 🎂 Start Countdown Timer
function startCountdown() {
    const birthday = new Date("August 25, 2025 00:00:00").getTime();

    setInterval(() => {
        let now = new Date().getTime();
        let timeLeft = birthday - now;

        if (timeLeft < 0) {
            document.getElementById("timer").innerHTML = "🎉 Happy Birthday baby! 🎂";
            return;
        }

        let days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        let hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById("timer").innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}

// 🎉 Confetti Animation (Fixed)
function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiCount = 150;
    const confetti = [];
    const colors = ['#ff4081', '#f57c00', '#ffeb3b', '#ff5252'];

    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height, // Start from the top
            r: Math.random() * 6 + 2,
            d: Math.random() * confettiCount,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngle: 0
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < confettiCount; i++) {
            let c = confetti[i];
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
            ctx.fillStyle = c.color;
            ctx.fill();
            c.y += Math.random() * 4 + 2; // Confetti falls smoothly
            if (c.y > canvas.height) c.y = -10;
        }
        requestAnimationFrame(draw);
    }

    draw();
}

// 🎁 Surprise Button (Open New Link)
function openSurprise() {
    window.open("https://janhvi-or-shiv.vercel.app/", "_blank");
}

// ⏳ Start Countdown
startCountdown();
