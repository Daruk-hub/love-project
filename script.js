const TIKTOK_URL = "https://vm.tiktok.com/ZNR3qtAkh/";
const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1517494305063833673/l9soDnXg2NpdwPz7MzQRvzLwhZ64vAvdDfQdg9gBqA1wNrqSXohee5SYHv21HjWjAxD3"; 

// Звездное небо
document.addEventListener("DOMContentLoaded", () => {
    const starsContainer = document.getElementById('stars-container');
    const starCount = 80;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        const size = Math.random() * 3 + 1;
        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.top = (Math.random() * 100) + "%";
        star.style.left = (Math.random() * 100) + "%";
        starsContainer.appendChild(star);
    }
    localStorage.removeItem("openedTikTok");
});

// Логика кнопки ТикТока
const tiktokBtn = document.getElementById("tiktokBtn");
const firstScreen = document.getElementById("firstScreen");
const questionScreen = document.getElementById("questionScreen");

if (tiktokBtn) {
    tiktokBtn.addEventListener("click", () => {
        localStorage.setItem("openedTikTok", "true");
        window.open(TIKTOK_URL, "_blank");
        setTimeout(switchToQuestion, 1000); 
    });
}

function switchToQuestion() {
    if (firstScreen && questionScreen) {
        firstScreen.classList.add("hidden");
        questionScreen.classList.remove("hidden");
    }
}

window.addEventListener("focus", () => {
    if (localStorage.getItem("openedTikTok") === "true") {
        switchToQuestion();
    }
});

// Логика ответов
async function answer(choice) {
    const result = document.getElementById("result");

    if (result) {
        if (choice === "Yes") {
            result.innerHTML = "I will love you forever ❤️";
            result.style.color = "#ff4d6d";
        } else {
            result.innerHTML = "I'm sad that you won't be my girlfriend... 💔";
            result.style.color = "#888";
        }
    }

    if (DISCORD_WEBHOOK && DISCORD_WEBHOOK !== "DISCORD_WEBHOOK_URL") {
        try {
            await fetch(DISCORD_WEBHOOK, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: "👑 Ответ от Ewa: " + choice })
            });
        } catch(e) {}
    }
}