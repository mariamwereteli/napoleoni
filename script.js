// 1. Background Effects
function createHearts() {
    const symbols = ['❤️', '💖', '✨'];
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-bg';
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        document.body.appendChild(heart);
    }
}
createHearts();

function celebrate() {
    for (let i = 0; i < 80; i++) {
        const c = document.createElement('div');
        c.style.cssText = `position:fixed;width:10px;height:10px;background:#ff4d6d;left:${Math.random()*100}vw;top:-10px;z-index:999;border-radius:50%;`;
        document.body.appendChild(c);
        c.animate([{transform:'translateY(0)',opacity:1},{transform:`translateY(100vh) rotate(360deg)`,opacity:0}], {duration:2500});
        setTimeout(() => c.remove(), 2500);
    }
}

// 2. Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");
const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");

// 3. Envelope Logic
if (envelope) {
    envelope.addEventListener("click", () => {
        envelope.style.display = "none";
        letter.style.display = "flex";
    });
}

// 4. THE VIRAL NO BUTTON (Mobile & Desktop)
if (noBtn) {
    let yesScale = 1;
    let count = 0;
    const lines = ["Are you sure?", "Really??", "Pleease?", "Don't do this! 😭", "JUST SAY YES!"];

    function teleport() {
        // Move button to random spot
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        // Update Text and Scale YES
        count++;
        title.innerText = lines[Math.min(count, lines.length - 1)];
        yesScale += 0.4;
        yesBtn.style.transform = `scale(${yesScale})`;
        yesBtn.style.zIndex = "100";
    }

    // Triggers on hover (desktop) AND tap (mobile)
    noBtn.addEventListener("mouseover", teleport);
    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault(); // Prevents the actual click
        teleport();
    });
}

// 5. YES Logic
if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        title.innerText = " ";
        catImg.src = "cat_dance.gif";
        document.getElementById("letter-buttons").style.display = "none";
        document.getElementById("final-text").style.display = "block";
        celebrate();
    });
}