
import './css/style.css';
import './css/responsive.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="header" data-reveal>
    <a href="#inicio" class="logo">RIZE<span>.</span>sites</a>

    <nav class="navigation">
      <a href="#inicio">Início</a>
      <a href="#projetos">Projetos</a>
      <a href="#beneficios">Benefícios</a>
      <a href="#planos">Planos</a>
    </nav>

    <a href="#contato" class="header-contact">
      Entre em contato
    </a>
  </header>

  <main>
    <section class="hero" id="inicio">
      <span class="eyebrow" data-reveal>
        SUA PRESENÇA DIGITAL COMEÇA AQUI
      </span>

      <h1 data-reveal>
        Seu negócio merece
        <span>um site profissional.</span>
      </h1>

      <p data-reveal>
        Criamos sites modernos para destacar sua empresa,
        conquistar clientes e fortalecer sua presença na internet.
      </p>

      <a href="#contato" class="button-primary" data-reveal>
        Entre em contato
      </a>

      <span class="hero-note" data-reveal>
        Design profissional · Responsivo · Moderno
      </span>
    </section>

    <div class="promo-strip">
      <div class="promo-track">
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO</span>
      </div>
    </div>

    <section class="section" id="projetos">
      <span class="eyebrow" data-reveal>NOSSO TRABALHO</span>
      <h2 data-reveal>Projetos que ganham destaque.</h2>
      <p data-reveal>
        Conheça alguns exemplos de experiências digitais.
      </p>

      <div class="projects-placeholder">
        <div class="project-card" data-reveal>
          <span>01 / PROJETO</span>
          <h3>Seu próximo projeto começa aqui.</h3>
          <p>Apresentação profissional para sua empresa.</p>
        </div>

        <div class="project-card" data-reveal>
          <span>02 / PROJETO</span>
          <h3>Sua marca merece destaque.</h3>
          <p>Design moderno e experiência digital.</p>
        </div>
      </div>
    </section>

    <section class="section" id="beneficios">
      <span class="eyebrow" data-reveal>POR QUE TER UM SITE?</span>
      <h2 data-reveal>Sua empresa merece ser encontrada.</h2>
      <p data-reveal>
        Apresente seus serviços, fortaleça sua marca
        e facilite o contato com seus clientes.
      </p>
    </section>

    <section class="section pricing" id="planos">
      <span class="eyebrow" data-reveal>INVESTIMENTO</span>
      <h2 data-reveal>Simples, transparente e profissional.</h2>

      <div class="price-card" data-reveal>
        <span>CRIAÇÃO DO SITE</span>
        <h3>R$ 300,00</h3>
        <p>Mensalidade de R$ 249,90.</p>
        <p>Domínio .com.br grátis por 1 ano.</p>
        <a href="#contato" class="button-primary">
          Entre em contato
        </a>
      </div>
    </section>

    <section class="section" id="contato">
      <span class="eyebrow" data-reveal>VAMOS CONVERSAR?</span>
      <h2 data-reveal>Seu próximo site começa aqui.</h2>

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
    <p>© ${new Date().getFullYear()} RIZE.sites. Todos os direitos reservados.</p>
  </footer>
`;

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

  revealElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add('is-visible');
  });
}
