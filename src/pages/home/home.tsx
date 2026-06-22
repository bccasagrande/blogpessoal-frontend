import './Home.css'

function Home() {
  return (
    <>
      <div className="home-container">

        <section className="hero">
          <div className="hero-content">
            <span className="hero-badge">Blog Pessoal</span>
            <h1 className="hero-title">
              Compartilhe suas <span className="hero-highlight">ideias</span> com o mundo
            </h1>
            <p className="hero-subtitle">
              Um espaço para explorar, aprender e compartilhar conhecimento.
              Descubra postagens sobre tecnologia, desenvolvimento e muito mais.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary">Ver postagens</button>
              <button className="btn btn-outline">Criar conta</button>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://i.imgur.com/fyfri1v.png"
              alt="Blog Pessoal ilustração"
              className="hero-img"
            />
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span className="stat-number">128</span>
            <span className="stat-label">Postagens</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">24</span>
            <span className="stat-label">Temas</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">1.2k</span>
            <span className="stat-label">Leitores</span>
          </div>
        </section>

        <section className="featured">
          <h2 className="section-title">Postagens em destaque</h2>
          <div className="posts-grid">
            <div className="post-card post-card--large">
              <div className="post-tag">React</div>
              <h3 className="post-title">Introdução ao React com TypeScript</h3>
              <p className="post-excerpt">
                Aprenda como criar aplicações modernas com React e TypeScript,
                explorando componentes funcionais, hooks e tipagem estática.
              </p>
              <div className="post-meta">
                <span className="post-author">por Ana Silva</span>
                <span className="post-date">15 Jun 2025</span>
              </div>
            </div>
            <div className="post-card">
              <div className="post-tag">Spring Boot</div>
              <h3 className="post-title">API REST com Spring Boot</h3>
              <p className="post-excerpt">
                Construindo um backend robusto com Spring Boot e boas práticas de desenvolvimento.
              </p>
              <div className="post-meta">
                <span className="post-author">por Carlos Lima</span>
                <span className="post-date">10 Jun 2025</span>
              </div>
            </div>
            <div className="post-card">
              <div className="post-tag">Git</div>
              <h3 className="post-title">Git na prática: fluxo de trabalho</h3>
              <p className="post-excerpt">
                Dominando Git e GitHub para colaborar em projetos de software com eficiência.
              </p>
              <div className="post-meta">
                <span className="post-author">por Maria Santos</span>
                <span className="post-date">05 Jun 2025</span>
              </div>
            </div>
          </div>
        </section>

        <section className="cta">
          <h2 className="cta-title">Comece a escrever hoje</h2>
          <p className="cta-subtitle">
            Crie sua conta gratuitamente e compartilhe suas ideias com a comunidade.
          </p>
          <button className="btn btn-primary btn--large">Criar minha conta</button>
        </section>

      </div>
    </>
  )
}

export default Home
