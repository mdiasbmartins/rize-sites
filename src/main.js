
import './css/style.css';
import './css/responsive.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <header class="header">
    <a href="#" class="logo">RIZE<span>.</span>sites</a>

    <nav class="navigation">
      <a href="#inicio">Início</a>
      <a href="#projetos">Projetos</a>
      <a href="#beneficios">Benefícios</a>
      <a href="#planos">Planos</a>
    </nav>

    <a href="#contato" class="header-contact">
      Entre em contato ↗
    </a>
  </header>

  <main>
    <section class="hero" id="inicio">
      <span class="eyebrow">SUA PRESENÇA DIGITAL COMEÇA AQUI</span>

      <h1>
        Seu negócio merece
        <span>um site profissional.</span>
      </h1>

      <p>
        Criamos sites modernos para destacar sua empresa,
        conquistar clientes e fortalecer sua presença na internet.
      </p>

      <a href="#contato" class="button-primary">
        Entre em contato ↗
      </a>

      <span class="hero-note">
        Design profissional · Responsivo · Moderno
      </span>
    </section>

    <div class="promo-strip">
      <div class="promo-track">
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO ✳</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO ✳</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO ✳</span>
        <span>DOMÍNIO .COM.BR GRÁTIS POR 1 ANO ✳</span>
      </div>
    </div>

    <section class="section" id="projetos">
      <span class="eyebrow">NOSSO TRABALHO</span>
      <h2>Projetos que ganham destaque.</h2>
      <p>Conheça alguns exemplos de experiências digitais.</p>

      <div class="projects-placeholder">
        <div class="project-card">
          <span>01 / PROJETO</span>
          <h3>Seu próximo projeto começa aqui.</h3>
          <p>Apresentação profissional para sua empresa.</p>
        </div>

        <div class="project-card">
          <span>02 / PROJETO</span>
          <h3>Sua marca merece destaque.</h3>
          <p>Design moderno e experiência digital.</p>
        </div>
      </div>
    </section>

    <section class="section" id="beneficios">
      <span class="eyebrow">POR QUE TER UM SITE?</span>
      <h2>Sua empresa merece ser encontrada.</h2>
      <p>
        Apresente seus serviços, fortaleça sua marca
        e facilite o contato com seus clientes.
      </p>
    </section>

    <section class="section pricing" id="planos">
      <span class="eyebrow">INVESTIMENTO</span>
      <h2>Simples, transparente e profissional.</h2>

      <div class="price-card">
        <span>CRIAÇÃO DO SITE</span>
        <h3>R$ 300,00</h3>
        <p>Mensalidade de R$ 249,90.</p>
        <p>Domínio .com.br grátis por 1 ano.</p>
        <a href="#contato" class="button-primary">
          Entre em contato ↗
        </a>
      </div>
    </section>

    <section class="section" id="contato">
      <span class="eyebrow">VAMOS CONVERSAR?</span>
      <h2>Seu próximo site começa aqui.</h2>
      <a
        href="https://wa.me/5581992458807"
        target="_blank"
        rel="noopener noreferrer"
        class="button-primary"
      >
        Fale conosco pelo WhatsApp ↗
      </a>
    </section>
  </main>

  <footer class="footer">
    <a href="#inicio" class="logo">RIZE<span>.</span>sites</a>
    <p>© ${new Date().getFullYear()} RIZE.sites. Todos os direitos reservados.</p>
  </footer>
`;
