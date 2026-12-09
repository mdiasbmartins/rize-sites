
import './css/style.css';
import './css/responsive.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="header">
    <a href="#inicio" class="logo">RIZE<span>.</span>sites</a>

    <button
      class="menu-toggle"
      type="button"
      aria-label="Abrir menu"
      aria-expanded="false"
      aria-controls="main-navigation"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
    <nav class="navigation" id="main-navigation">
      <a href="#inicio">Início</a>
      <a href="#projetos">Projetos</a>
      <a href="#beneficios">Benefícios</a>
      <a href="#processo">Como funciona</a>
      <a href="#planos">Planos</a>
    </nav>

    <a href="#contato" class="header-contact">
      Entre em contato
    </a>
  </header>
  <main>
    <!-- APRESENTAÇÃO -->
    <section class="hero" id="inicio">
      <div class="hero-content">
        <span class="eyebrow" data-reveal>
          SUA PRESENÇA DIGITAL COMEÇA AQUI
        </span>

        <h1 data-reveal>
          Seu negócio merece
          <span>um site profissional.</span>
        </h1>

        <p data-reveal>
          Criamos sites profissionais que valorizam sua marca, apresentam
          seus serviços e facilitam a conexão com seus futuros clientes.
        </p>
        <a href="#contato" class="button-primary" data-reveal>
          Entre em contato
        </a>

        <span class="hero-note" data-reveal>
          Design profissional · Responsivo · Moderno
        </span>
      </div>

      <div class="hero-visual" data-reveal aria-label="Ilustração de um site em notebook e celular">
        <div class="device-glow"></div>
        <div class="laptop">
          <div class="laptop-screen">
            <div class="mockup-site">
              <span class="mockup-logo">RIZE<span>.</span>sites</span>
              <div class="mockup-line"></div>
              <strong>Seu negócio<br>no próximo nível.</strong>
              <div class="mockup-button">Seu site começa aqui</div>
            </div>
          </div>
          <div class="laptop-base"></div>
        </div>
        <div class="phone">
          <div class="phone-screen">
            <span class="mockup-logo">RIZE<span>.</span>sites</span>
            <strong>Seu negócio<br>no próximo nível.</strong>
            <div class="mockup-button">Saiba mais</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAIXA PROMOCIONAL -->
    <div class="promo-strip">
      <div class="promo-track">
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
      </div>
    </div>

    <!-- PORTFÓLIO -->
    <section class="section portfolio-section" id="projetos">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">NOSSO PORTFÓLIO</span>
        <h2>Projetos que transformam ideias em presença digital.</h2>
        <p>
          Conheça algumas demonstrações visuais de como sua marca
          pode se apresentar na internet.
        </p>
      </div>

      <div class="portfolio-carousel" data-reveal>
        <div class="portfolio-track">

          <article class="portfolio-card">
            <div style="width:100%; aspect-ratio:16/9; overflow:hidden; border:0; border-radius:12px; background:#101010;">
              <img
                src="https://images.unsplash.com/photo-1792523227995-9ac04cf1d94d?auto=format&fit=crop&fm=jpg&q=85&w=1920" loading="lazy" decoding="async" draggable="false"
                alt="Projeto demonstrativo Trono Barbearia"
                style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;"
              >
            </div>
          </article>

          <article class="portfolio-card">
            <div style="width:100%; aspect-ratio:16/9; overflow:hidden; border:0; border-radius:12px; background:#101010;">
              <img
                src="https://images.unsplash.com/photo-1707902665498-a202981fb5ac?auto=format&fit=crop&fm=jpg&q=85&w=1920" loading="lazy" decoding="async" draggable="false"
                alt="Projeto demonstrativo Kamila Beltrão BPO Financeiro"
                style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;"
              >
            </div>
          </article>

          <article class="portfolio-card">
            <div style="width:100%; aspect-ratio:16/9; overflow:hidden; border:0; border-radius:12px; background:#101010;">
              <img
                src="https://images.unsplash.com/photo-1718466044521-d38654f3ba0a?auto=format&fit=crop&fm=jpg&q=85&w=1920" loading="lazy" decoding="async" draggable="false"
                alt="Projeto demonstrativo VK Perfumes"
                style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;"
              >
            </div>
          </article>

        </div>

        <div class="portfolio-controls">
          <button class="portfolio-arrow portfolio-prev" type="button" aria-label="Projeto anterior">
            &#8592;
          </button>
          <div class="portfolio-dots" aria-label="Navegação do portfólio"></div>
          <button class="portfolio-arrow portfolio-next" type="button" aria-label="Próximo projeto">
            &#8594;
          </button>
        </div>
      </div>
    </section>

    <!-- BENEFÍCIOS -->
    <section class="section benefits-section" id="beneficios">
      <div class="benefits-visual" data-reveal>
        <div class="benefits-orbit"></div>
        <div class="benefits-phone">
          <div class="benefits-chart">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <strong>+</strong>
          <small>PRESENÇA DIGITAL</small>
        </div>
      </div>
      <div class="benefits-content" data-reveal>
        <span class="eyebrow">POR QUE TER UM SITE?</span>
        <h2>Sua empresa merece uma presença digital à altura.</h2>
        <p>
          Apresente seus serviços com clareza, fortaleça sua identidade
          e facilite o contato com seus clientes.
        </p>
        <ul class="benefits-list">
          <li>Mais visibilidade para sua marca.</li>
          <li>Apresentação profissional dos seus serviços.</li>
          <li>Comunicação acessível com seus clientes.</li>
          <li>Seu negócio disponível na internet.</li>
        </ul>
      </div>
    </section>

    <!-- PROCESSO -->
    <section class="section process-section" id="processo">
      <div class="section-heading" data-reveal>
        <span class="eyebrow">SIMPLES E DIRETO</span>
        <h2>Do primeiro contato à publicação do seu site.</h2>
        <p>
          Um processo simples, organizado e pensado para tirar seu projeto do papel.
        </p>
      </div>
      <div class="process-grid">
        <article class="process-card" data-reveal>
          <span class="process-number">01</span>
          <div class="process-icon">01</div>
          <h3>Vamos conversar</h3>
          <p>
            Entendemos seu negócio e suas necessidades.
          </p>
        </article>
        <article class="process-card" data-reveal>
          <span class="process-number">02</span>
          <div class="process-icon">02</div>
          <h3>Criamos seu site</h3>
          <p>
            Desenvolvemos uma apresentação digital alinhada à sua marca.
          </p>
        </article>
        <article class="process-card" data-reveal>
          <span class="process-number">03</span>
          <div class="process-icon">03</div>
          <h3>Publicação</h3>
          <p>
            Após a aprovação, colocamos seu site no ar.
          </p>
        </article>
      </div>

      <p class="delivery-note" data-reveal>
        Prazo de entrega: até 24 horas, conforme as condições do projeto.
      </p>
    </section>

    <!-- PREÇOS -->
    <section class="section pricing" id="planos">
      <div class="pricing-intro" data-reveal>
        <span class="eyebrow">INVESTIMENTO</span>
        <h2>Seu negócio pode ter um site profissional com investimento acessível.</h2>
        <p>
          Um investimento para apresentar sua marca com profissionalismo na internet.
        </p>
      </div>

      <div class="price-card" data-reveal>
        <span class="price-label">CRIAÇÃO DO SITE</span>
        <h3>R$ 300,00</h3>
        <div class="price-divider"></div>

        <p>Mensalidade de <strong>R$ 149,99</strong>.</p>
        <p>Domínio .com.br grátis por 1 ano.</p>

        <a href="#contato" class="button-primary">
          Entre em contato
        </a>
      </div>
    </section>

    <!-- CONTATO -->
    <section class="section contact-section" id="contato">
      <div class="contact-content" data-reveal>
        <span class="eyebrow">VAMOS CONVERSAR?</span>
        <h2>Sua marca merece ocupar seu espaço na internet.</h2>
        <p>
          Conte para nós sobre seu negócio. Vamos conversar e começar
          a construir sua presença digital.
        </p>
      </div>
      <a
        href="https://wa.me/5581992458807"
        target="_blank"
        rel="noopener noreferrer"
        class="button-primary whatsapp-button"
        data-reveal
      >
        <svg
          class="whatsapp-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="21"
          height="21"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.83 1.49h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.44ZM12.09 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.98 2.89a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.87-9.89 9.87Zm5.42-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
        </svg>
        Fale conosco pelo WhatsApp
      </a>
    </section>
  </main>
  <footer class="footer">
    <a href="#inicio" class="logo">RIZE<span>.</span>sites</a>
    <p>RIZE.sites — Sua presença digital começa aqui.</p>
    <p>© ${new Date().getFullYear()} RIZE.sites. Todos os direitos reservados.</p>
  </footer>
`;

/* MENU MOBILE */

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Abrir menu' : 'Fechar menu'
  );

  navigation.classList.toggle('menu-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('menu-open');
  });
});

/* ANIMAÇÕES DE ENTRADA */

const revealElements = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    }
  );
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => {
    element.classList.add('is-visible');
  });
}

/* CARROSSEL DO PORTFÓLIO */

const portfolioTrack = document.querySelector('.portfolio-track');
const portfolioCards = [...document.querySelectorAll('.portfolio-card')];
const portfolioDots = document.querySelector('.portfolio-dots');
const previousButton = document.querySelector('.portfolio-prev');
const nextButton = document.querySelector('.portfolio-next');
const carousel = document.querySelector('.portfolio-carousel');

let currentSlide = 0;
let carouselTimer;

portfolioCards.forEach((card, index) => {
  const dot = document.createElement('button');

  dot.type = 'button';
  dot.className = 'portfolio-dot';
  dot.setAttribute('aria-label', 'Ver projeto ' + (index + 1));

  dot.addEventListener('click', () => {
    goToSlide(index);
    restartCarousel();
  });

  portfolioDots.appendChild(dot);
});

const dots = [...document.querySelectorAll('.portfolio-dot')];

function goToSlide(index) {
  currentSlide = (index + portfolioCards.length) % portfolioCards.length;
  portfolioTrack.style.transform =
    'translateX(-' + (currentSlide * 100) + '%)';

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === currentSlide);
    dot.setAttribute(
      'aria-current',
      dotIndex === currentSlide ? 'true' : 'false'
    );
  });
}

previousButton.addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  restartCarousel();
});

nextButton.addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  restartCarousel();
});

function stopCarousel() {
  clearInterval(carouselTimer);
}

function startCarousel() {
  stopCarousel();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  carouselTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4000);
}

function restartCarousel() {
  startCarousel();
}

carousel.addEventListener('mouseenter', stopCarousel);
carousel.addEventListener('mouseleave', startCarousel);
carousel.addEventListener('focusin', stopCarousel);
carousel.addEventListener('focusout', (event) => {
  if (!carousel.contains(event.relatedTarget)) {
    startCarousel();
  }
});

goToSlide(0);
startCarousel();

/* ARRASTE DO PORTFÓLIO */

let dragStartX = 0;
let isDragging = false;

portfolioTrack.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  dragStartX = event.clientX;
  isDragging = true;
  stopCarousel();
});

portfolioTrack.addEventListener('pointerup', (event) => {
  if (!isDragging) return;

  const dragDistance = event.clientX - dragStartX;

  if (dragDistance < -50) {
    goToSlide(currentSlide + 1);
  } else if (dragDistance > 50) {
    goToSlide(currentSlide - 1);
  }

  isDragging = false;
  startCarousel();
});

portfolioTrack.addEventListener('pointercancel', () => {
  isDragging = false;
  startCarousel();
});

portfolioTrack.addEventListener('lostpointercapture', () => {
  isDragging = false;
  startCarousel();
});

portfolioTrack.addEventListener('pointerdown', (event) => {
  portfolioTrack.setPointerCapture(event.pointerId);
});
