// ---------- Animação dos cards ----------
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, i) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, i * 200);
    });
});

// ---------- Curiosidades ----------
const curiosidades = [
    "O Japão possui mais de 5 milhões de máquinas de venda automática.",
    "O Monte Fuji é considerado uma montanha sagrada.",
    "O trem-bala Shinkansen é famoso pela pontualidade extrema.",
    "Tóquio é a cidade com mais estrelas Michelin do mundo.",
    "O Japão tem um dos menores índices de criminalidade do planeta.",
    "Há mais animais de estimação do que crianças no Japão.",
    "O karaokê foi inventado no Japão.",
    "O país possui mais de 6 mil ilhas."
];

document.getElementById("btnCuriosidade").addEventListener("click", () => {
    const indice = Math.floor(Math.random() * curiosidades.length);
    document.getElementById("textoCuriosidade").textContent = curiosidades[indice];
});

// ---------- Tema Claro/Escuro ----------
const toggleDark = document.getElementById("toggleDark");

toggleDark.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    toggleDark.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});
