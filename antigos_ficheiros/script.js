document.addEventListener('DOMContentLoaded', () => {

  const textareaComentario = document.getElementById('comentario');
  const btnSubmeter = document.getElementById('btn-submeter');
  const avisoMensagem = document.getElementById('aviso-obsceno');
  
  const palavrasObscenas = [
    'alcoviteiro', 'biltre', 'beócio', 'calhorda', 'energúmeno', 
    'janota', 'mentecapto', 'mequetrefe', 'mocorongo', 'paspalho', 
    'palerma', 'patife', 'pulha', 'purgante', 'sacripanta'
  ];

  if (textareaComentario && btnSubmeter && avisoMensagem) {
      textareaComentario.addEventListener('input', (e) => {
          const texto = e.target.value.toLowerCase();
          
          const contemPalavrao = palavrasObscenas.some(palavra => texto.includes(palavra));

          if (contemPalavrao) {
              avisoMensagem.style.display = 'block';
              btnSubmeter.disabled = true;
              btnSubmeter.style.backgroundColor = '#ccc';
          } else {
              avisoMensagem.style.display = 'none';
              btnSubmeter.disabled = false;
              btnSubmeter.style.backgroundColor = '#2196F3';
          }
      });
  }

  const imgSlide = document.getElementById('img-slide');
  if (imgSlide) {
      const imagens = [
          './images/bluelight.jpg',
          './images/green-yellow-light.jpg',
          './images/pexels.jpg',
          './images/tech-background.jpg'
      ];
      let indiceAtual = 0;

      window.mudarSlide = function(direcao) {
          indiceAtual += direcao;
          
          if (indiceAtual >= imagens.length) indiceAtual = 0;
          if (indiceAtual < 0) indiceAtual = imagens.length - 1;
          
          imgSlide.src = imagens[indiceAtual];
      };

      setInterval(() => {
          window.mudarSlide(1);
      }, 4000);
  }

  const contador = document.getElementById('contador');
  if (contador) {
      const dataEvento = new Date("2026-07-10T10:00:00");

      setInterval(() => {
          const dataAtual = new Date();
          const dif = Math.floor((dataEvento - dataAtual) / 1000);

          if (dif > 0) {
              const dias = Math.floor(dif / (60 * 60 * 24));
              const horas = Math.floor((dif % (60 * 60 * 24)) / (60 * 60));
              const minutos = Math.floor((dif % (60 * 60)) / 60);
              const segundos = dif % 60;
              
              contador.innerHTML = `Faltam <strong>${dias} dias, ${horas}h ${minutos}m ${segundos}s</strong>`;
          } else {
              contador.innerHTML = "O evento já começou!";
          }
      }, 1000);
  }
});

window.alterarQuantidade = function(idSpan, incremento) {
  const el = document.getElementById(idSpan);
  let valorAtual = parseInt(el.innerText) + incremento;
  
  if (valorAtual < 0) valorAtual = 0; 
  
  el.innerText = valorAtual;
  atualizarTotal();
};

window.atualizarTotal = function() {
  const qtdDia = parseInt(document.getElementById('qtd-dia').innerText);
  const qtdPasse = parseInt(document.getElementById('qtd-passe').innerText);
  const qtdPremium = parseInt(document.getElementById('qtd-premium').innerText);
  
  const total = (qtdDia * 40) + (qtdPasse * 80) + (qtdPremium * 100);
  document.getElementById('total-preco').innerText = total + "€";
};

window.comprarBilhetes = function() {
  const total = parseInt(document.getElementById('total-preco').innerText);
  if (total > 0) {
      alert("Compra realizada com sucesso!");
  } else {
      alert("Por favor, selecione pelo menos um bilhete antes de comprar.");
  }
};