
onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
  };

  const gameLinks = {
        hangman: "hangman.html",
        tetris: "tetris.html",
        scramble: "scramble.html",
        mario: "mario.html",
        vocab: "vocabulary1.html",
        memory: "memory.html"
    };

    document.querySelectorAll('.game-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const game = this.getAttribute('data-game');
            if(gameLinks[game]) {
                this.style.transform = "scale(1.15) rotate(2deg)";
                setTimeout(() => {
                    window.location.href = gameLinks[game];
                }, 180);
            }
        });
        btn.addEventListener('mouseenter', function() {
            this.style.boxShadow = "0 0 32px #fffbe7, 0 8px 32px #ffe066cc";
        });
        btn.addEventListener('mouseleave', function() {
            this.style.boxShadow = "";
        });
        });