// ========== MENU RESPONSIVO ==========
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function fecharMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    mainNav.classList.remove('is-open');
}

menuToggle.addEventListener('click', () => {
    const aberto = menuToggle.getAttribute('aria-expanded') === 'true';
    if (aberto) {
        fecharMenu();
    } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Fechar menu');
        mainNav.classList.add('is-open');
    }
});

// Fecha o menu ao clicar em um link
mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', fecharMenu);
});

// Fecha o menu ao clicar fora dele ou pressionar Esc
document.addEventListener('click', (event) => {
    if (!mainNav.classList.contains('is-open')) return;
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        fecharMenu();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') fecharMenu();
});

// Fecha o menu se a tela voltar ao tamanho de desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 900) fecharMenu();
});

// ========== VÍDEOS SOB DEMANDA ==========
const videos = document.querySelectorAll('video[data-src]');

function carregarVideo(video) {
    if (video.dataset.carregado === 'true') return;
    video.src = video.dataset.src;
    video.dataset.carregado = 'true';
}

if ('IntersectionObserver' in window) {
    const observadorVideos = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            carregarVideo(entrada.target);
            observador.unobserve(entrada.target);
        });
    }, { rootMargin: '300px 0px' });

    videos.forEach((video) => observadorVideos.observe(video));
} else {
    videos.forEach(carregarVideo);
}

// ========== PICHAÇÃO: DISPARA QUANDO O HERO ENTRA NA TELA ==========
const hero = document.querySelector('.hero');

if (hero) {
    if ('IntersectionObserver' in window) {
        const observador = new IntersectionObserver((entradas, obs) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    hero.classList.add('pintar');
                    obs.disconnect(); // roda uma única vez, sem consumir recursos depois
                }
            });
        }, { threshold: 0.3 });

        observador.observe(hero);
    } else {
        // Navegadores antigos: mostra a pichação sem animação
        hero.classList.add('pintar');
    }
}

// ========== FORMULÁRIO DE DISPONIBILIDADE -> WHATSAPP ==========
// Troque XXXXXXXXXXXX pelo número com DDI + DDD + telefone, somente números
const numeroWhatsApp = '55XXXXXXXXXXXX';
const formAgendamento = document.querySelector('#form-agendamento');

if (formAgendamento) {
    formAgendamento.addEventListener('submit', (event) => {
        event.preventDefault();

        const dia = formAgendamento.querySelector('#agenda-dia').value;
        const horario = formAgendamento.querySelector('#agenda-horario').value;
        const servico = formAgendamento.querySelector('#agenda-servico').value;

        const [ano, mes, data] = dia.split('-');
        const diaFormatado = `${data}/${mes}/${ano}`;

        const mensagem =
            'Olá! Gostaria de consultar disponibilidade.\n' +
            `Dia: ${diaFormatado}\n` +
            `Horário: ${horario}\n` +
            `Serviço: ${servico}`;

        window.open(
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`,
            '_blank',
            'noopener,noreferrer'
        );
    });
}
