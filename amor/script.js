function verificarSenha() {
      const senhaCorreta = "amoreterno";
      const entrada = document.getElementById("senhaInput").value;
      const erro = document.getElementById("mensagemErro");
      
      if (entrada === senhaCorreta) {
        document.getElementById("telaSenha").style.display = "none";
        document.body.style.overflow = "auto";

        // Toca a música e atualiza o ícone
        musica.play();
        iconeMusica.className = "fa-solid fa-pause"; // Música começa tocando, então é pause
      } else {
        erro.textContent = "Senha incorreta 💔";
      }
    }

    function togglePlayPause() {
      if (musica.paused) {
        musica.play();
        iconeMusica.className = "fa-solid fa-pause"; // Mudou para "pause" porque está tocando
      } else {
        musica.pause();
        iconeMusica.className = "fa-solid fa-play"; // Mudou para "play" porque está pausado
      }
    }

    function ajustarVolume(valor) {
      musica.volume = valor;
    }

    // Impede rolagem enquanto bloqueado
    document.body.style.overflow = "hidden";
  </script>