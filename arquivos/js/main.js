document.addEventListener('DOMContentLoaded', function(){
  // Elementos principais do menu mobile
  const btn = document.querySelector('.header__menu-toggle');
  const nav = document.getElementById('main-nav');
  const body = document.body;

  // FUNÇÃO PRINCIPAL: Abre/fecha o menu mobile e gerencia acessibilidade
  function toggleNav(){
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const newState = !expanded;
    
    // Atualiza estado visual e de acessibilidade
    btn.setAttribute('aria-expanded', String(newState));
    nav.setAttribute('aria-hidden', String(!newState));
    
    // Gerencia o scroll da página e foco do teclado
    if (newState) {
      body.classList.add('menu-open');
      const firstLink = nav.querySelector('.nav__link');
      if (firstLink) {
        setTimeout(() => firstLink.focus(), 100); // Foco no primeiro link para navegação por teclado
      }
    } else {
      body.classList.remove('menu-open');
      btn.focus(); // Devolve foco ao botão do menu
    }
  }

  // EVENTO PRINCIPAL: Clique no botão hambúrguer/X
  btn.addEventListener('click', toggleNav);

  // EVENTO SECUNDÁRIO: Fecha menu ao clicar em links internos
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      if (btn.getAttribute('aria-expanded') === 'true') {
        toggleNav();
      }
    });
  });

  // EVENTO DE TECLADO: Fecha menu com tecla Escape
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && nav.getAttribute('aria-hidden') === 'false'){
      toggleNav();
    }
  });

  // FUNCIONALIDADE PRINCIPAL: Scroll suave para âncoras internas
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href && href.startsWith('#') && href.length > 1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'start'});
          // Fecha menu se estiver aberto durante navegação mobile
          if(btn.getAttribute('aria-expanded') === 'true') toggleNav();
        }
      }
    })
  });

  // FORMULÁRIO: Validação e envio da newsletter (simulado)
  const form = document.querySelector('.newsletter__form');
  form && form.addEventListener('submit', function(e){
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if(input && input.checkValidity()){
      // Feedback visual de sucesso sem recarregar página
      const prev = document.querySelector('.newsletter__msg');
      if(prev) prev.remove();
      const msg = document.createElement('div');
      msg.className = 'newsletter__msg';
      msg.setAttribute('role','status');
      msg.textContent = 'Obrigado! E-mail cadastrado.';
      form.appendChild(msg);
      input.value = '';
      setTimeout(()=> msg.remove(), 3200); // Remove mensagem após 3.2 segundos
    } else {
      input.reportValidity(); // Mostra validação nativa do navegador
    }
  })
});