function afficherMessage() {
    const message = document.getElementById("message");

    message.textContent = "✨ Merci d'avoir cliqué ! Bienvenue sur mon site 💖";

    // Petite animation
    message.style.opacity = "0";
    setTimeout(() => {
        message.style.opacity = "1";
    }, 100);
}