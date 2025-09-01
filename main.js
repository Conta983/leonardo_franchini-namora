

// JS simples para:
// - Alternar menu mobile
// - Destacar link ativo do menu
// - Simular envio do formulário de contato (visual apenas)


// Alternar menu no mobile
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('primary-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Destacar link ativo pela URL
const current = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === current) a.classList.add('active');
});

// Atualizar ano no rodapé automaticamente
const y = document.getElementById('ano');
if (y) y.textContent = new Date().getFullYear();

// Simular envio do formulário (apenas visual)
const form = document.getElementById('contact-form');
const toast = document.getElementById('toast');
if (form && toast) {
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede recarregar a página
    const data = new FormData(form);
    const nome = data.get('name');
    // Exibe uma mensagem de sucesso visual
    toast.textContent = `Obrigado, ${nome || 'pessoa'}! Sua mensagem foi registrada (demonstração).`;
    toast.classList.add('show');
    // Limpa os campos só para simular
    form.reset();
    setTimeout(() => toast.classList.remove('show'), 4000);
  });
}
