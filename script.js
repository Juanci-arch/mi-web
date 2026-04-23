// Menú hamburguesa para móviles const menu = document.querySelector('nav'); const
btnMenu = document.getElementById('btn-menu'); if (btnMenu) {
btnMenu.addEventListener('click', () => { menu.classList.toggle('abierto'); }); } //
Animación al hacer scroll const secciones = document.querySelectorAll('section'); const
observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if
(entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform
= 'translateY(0)'; } }); }, { threshold: 0.1 }); secciones.forEach(s => {
s.style.opacity = '0'; s.style.transform = 'translateY(30px)'; s.style.transition =
'opacity 0.6s, transform 0.6s'; observer.observe(s); }); // Copiar email al
portapapeles function copiarEmail() {
navigator.clipboard.writeText('tuemail@ejemplo.com'); alert('¡Email copiado al
portapapeles!'); }
