// =========================
// Navegação móvel (hambúrguer)
// =========================
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('ativo');
    burger.classList.toggle('ativo');
});

// Fecha o menu ao clicar em um link (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('ativo');
        burger.classList.remove('ativo');
    });
});

// =========================
// Efeito de scroll na navbar
// =========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Destaca o link da seção visível
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let atual = '';
    sections.forEach(sec => {
        const secTop = sec.offsetTop;
        const secHeight = sec.clientHeight;
        if (pageYOffset >= secTop - 150) {
            atual = sec.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('ativo');
        if (item.getAttribute('href') === '#' + atual) {
            item.classList.add('ativo');
        }
    });
});

// =========================
// Portfólio — cards dinâmicos
// =========================
const projetos = [
    {
        id: 1,
        titulo: 'Projeto 1',
        descricao: 'Descrição do primeiro trabalho da Karen.',
        imagem: 'img/projetos/projeto-1/DSC09807.jpg',
    },
    {
        id: 2,
        titulo: 'Projeto 2',
        descricao: 'Descrição do segundo trabalho.',
        imagem: 'img/projetos/projeto-2/IMG_4672.JPG',
    },
    {
        id: 3,
        titulo: 'Projeto 3',
        descricao: 'Descrição do terceiro trabalho.',
        imagem: 'img/projetos/projeto-3/IMG_9423.PNG',
    },
    {
        id: 4,
        titulo: 'Projeto 4',
        descricao: 'Descrição do quarto trabalho.',
        imagem: 'img/projetos/projeto-4/IMG_1905.jpg',
    },
    {
        id: 5,
        titulo: 'Projeto 5',
        descricao: 'Descrição do quinto trabalho.',
        imagem: 'img/projetos/projeto-5/6FBA991A-49D0-4FDC-B0AB-207EB19B1549.jpg',
    },
    {
        id: 6,
        titulo: 'Projeto 6',
        descricao: 'Descrição do sexto trabalho.',
        imagem: 'img/projetos/projeto-6/IMG_5336.PNG',
    },
];

const galeria = document.getElementById('galeria');

projetos.forEach((projeto) => {
    const card = document.createElement('div');
    card.className = 'card-portfolio';
    card.innerHTML = `
        <div class="card-imagem">
            ${projeto.imagem
                ? `<img src="${projeto.imagem}" alt="${projeto.titulo}" loading="lazy">`
                : `
                <div class="placeholder-texto">
                    <span>📷</span>
                    <span>Foto do projeto ${projeto.id}</span>
                </div>
                `
            }
        </div>
        <div class="card-info">
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
        </div>
    `;
    galeria.appendChild(card);
});

// =========================
// Formulário de contato -> WhatsApp
// =========================
const form = document.getElementById('form-contato');
const numeroWhatsApp = '5581996205847'; // código do país + DDD + número, sem símbolos

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const mensagem = form.querySelector('textarea').value;

    const texto = `Olá, Karen! 👋🌸\n\nRecebi uma nova mensagem pelo seu portfólio:\n\n👤 *Nome:* ${nome}\n📧 *E-mail:* ${email}\n\n💬 *Mensagem:*\n${mensagem}\n\n—\nEnviado através do Portfólio Karen Abrantes ✨`;
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

    // Abre o WhatsApp em uma nova aba
    window.open(urlWhatsApp, '_blank');

    // Feedback visual no botão
    const btn = form.querySelector('button[type="submit"]');
    const textoOriginal = btn.textContent;
    btn.textContent = 'Abrindo WhatsApp...';
    btn.disabled = true;

    setTimeout(() => {
        form.reset();
        btn.textContent = textoOriginal;
        btn.disabled = false;
    }, 1500);
});

// Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();