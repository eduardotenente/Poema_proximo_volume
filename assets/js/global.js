const hora = new Date().getHours();
let gifFundo = "";

// Define o GIF com base no horário
if (hora >= 6 && hora < 12) {
gifFundo = "-\ Find\ &\ Share\ on\ GIPHY.gif"; // Manhã (6h às 11h59)
} else if (hora >= 12 && hora < 18) {
gifFundo = "tarde.gif"; // Tarde (12h às 17h59)
} else {
gifFundo = "noite.gif"; // Noite (18h às 5h59)
}
document.body.style.backgroundImage = `url('${gifFundo}')`;


const audio = document.getElementById("love_me_not");
const telaEntrada = document.getElementById("tela-entrada");
const btnEntrar = document.querySelector("button");
const poemaConteudo = document.getElementById("poemaConteudo");
const inicio = 13;
const fim = 640;

function controlarFim() {
    if (audio.currentTime >= fim) {
        audio.pause();
        audio.removeEventListener("timeupdate", controlarFim);
    }
}

btnEntrar.addEventListener("click", () => {
    telaEntrada.style.display = "none";
    poemaConteudo.style.display = "block";
    audio.currentTime = inicio;
    audio.addEventListener("timeupdate", controlarFim);
    audio.play().catch(error => {
        console.log("Erro ao tocar áudio:", error);
    });
});