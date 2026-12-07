for (const cartao of document.querySelectorAll('.cartao')) {
  const pergunta = cartao.querySelector('.frente').textContent.trim();
  const resposta = cartao.querySelector('.verso').textContent.trim();

  cartao.addEventListener('click', () => {
    const mostrarVerso = cartao.getAttribute('aria-pressed') !== 'true';
    cartao.setAttribute('aria-pressed', String(mostrarVerso));
    cartao.setAttribute('aria-label', mostrarVerso ? resposta : pergunta + ' Virar cartão.');
  });
}
