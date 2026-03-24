function reproducirMusica(idAudio) {
  var audio = document.getElementById(idAudio);
  if (audio) {
      audio.play();
  } else {
      console.error("No se encontró el elemento de audio con id:", idAudio);
  }
}

function pausarMusica(idAudio) {
  var audio = document.getElementById(idAudio);
  if (audio) {
      audio.pause();
  } else {
      console.error("No se encontró el elemento de audio con id:", idAudio);
  }
}
 