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