const WHATSAPP_NUMBER = '555185724134'; 
const WHATSAPP_MESSAGE = 'Olá! Vi o site da JS Gesso e gostaria de solicitar um orçamento para um projeto.';

// --- FUNÇÃO WHATSAPP ---
function abrirWhatsapp() {
    const textoCodificado = encodeURIComponent(WHATSAPP_MESSAGE);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${textoCodificado}`;
    window.open(url, '_blank');
}

// --- MENU MOBILE ---
const btnMobile = document.getElementById('mobile-menu-btn');
const menuMobile = document.getElementById('mobile-menu');

if (btnMobile && menuMobile) {
    btnMobile.addEventListener('click', () => {
        menuMobile.classList.toggle('hidden');
    });

    // Fechar menu ao clicar em um link
    const linksMobile = menuMobile.querySelectorAll('a');
    linksMobile.forEach(link => {
        link.addEventListener('click', () => {
            menuMobile.classList.add('hidden');
        });
    });
}

// --- ANO ATUAL NO RODAPÉ ---
const elAno = document.getElementById('anoAtual');
if (elAno) {
    elAno.textContent = new Date().getFullYear();
}

// --- LIGHTBOX (GALERIA) ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');

function abrirImagem(elemento) {
    const img = elemento.querySelector('img');
    const titulo = elemento.querySelector('h3').textContent;
    const descricao = elemento.querySelector('p').textContent;

    if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        if(lightboxTitle) lightboxTitle.textContent = titulo;
        if(lightboxDesc) lightboxDesc.textContent = descricao;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evita scroll na página de fundo
    }
}

function fecharImagem() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Libera o scroll
    }
}

// Fechar com ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        fecharImagem();
    }
});