

const palette = {
  black: "#0b0b0b",
  blackAlt: "#111111",
  gold: "#c9a24d",
  goldAlt: "#d4af37",
  white: "#ffffff",
  grayBg: "#f7f7f7",
  green: "#22c55e",
};

function IconPin({ size = 24, color = palette.goldAlt }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12z" stroke={color} strokeWidth="1.5" />
      <circle cx="12" cy="10" r="2.5" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function IconPerson({ size = 24, color = palette.goldAlt }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="7" r="3.5" stroke={color} strokeWidth="1.5" />
      <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function IconPhone({ size = 24, color = palette.goldAlt }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function IconClock({ size = 24, color = palette.goldAlt }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" />
      <path d="M12 7v5l3 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Footer() {
  const whatsappOffice = "https://wa.me/553182970216";
  const telOffice = "tel:+553182970216";
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="footer-brand">
            <div className="footer-title">Bomtempo & Ferreira<br />Advocacia</div>
            <div className="footer-slogan">Compromisso com a Justiça, Excelência na Advocacia.</div>
          </div>
        </div>
        <div className="footer-col">
          <div className="footer-section-title">Contato</div>
          <div className="footer-item">
            <span>📍 Endereço:</span>
            <div>Rua Chile 658 – Nações Unidas – Sabará, MG</div>
          </div>
          <div className="footer-item">
            <span>📞 Telefone:</span>
            <a href={telOffice}>+55 31 8297-0216</a>
          </div>
          <div className="footer-item">
            <span>📧 Emails:</span>
            <div style={{display:'grid', gap:'4px'}}>
              <a href="mailto:draizabelbomtempo@gmail.com">draizabelbomtempo@gmail.com</a>
              <a href="mailto:cesar.hsf@gmail.com">cesar.hsf@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="footer-col">
          <div className="footer-section-title">Áreas de Atuação</div>
          <ul className="footer-list">
            <li>Direito Civil</li>
            <li>Direito Trabalhista</li>
            <li>Direito Previdenciário</li>
            <li>Direito de Família</li>
            <li>Direito do Consumidor</li>
            <li>Locação de Imóveis</li>
          </ul>
        </div>
        <div className="footer-col">
          <div className="footer-section-title">Redes Sociais</div>
          <ul className="footer-links">
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href={whatsappOffice} target="_blank" rel="noreferrer">WhatsApp Oficial</a></li>
          </ul>
        </div>
      </div>
      <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ VOLTAR AO TOPO</button>
      <div style={{marginTop: 24, textAlign: "center", color: palette.goldAlt}}>
        <div>© 2025 Bomtempo & Ferreira Advocacia. Todos os direitos reservados.</div>
        <div>OAB – Direitos e Licenciatura assegurados conforme legislação vigente.</div>
      </div>
    </footer>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <img
            src="/Desenho.png?v=1"
            alt="Bomtempo & Ferreira"
            className="header-logo"
            data-try="png"
            onError={(e) => {
              const el = e.currentTarget;
              if (el.dataset.try === "png") {
                el.src = "/Desenho.jpg?v=1";
                el.dataset.try = "jpg";
                return;
              }
              el.style.display = "none";
            }}
          />
          <div className="header-name">
            <div className="header-title">Bomtempo & Ferreira</div>
            <div className="header-sub">Advocacia</div>
          </div>
        </div>
        <div className="header-spacer" />
        <nav className="nav header-right">
          <a href="#formas-de-contato">Formas de Contato</a>
          <a href="#quem-nos-somos">Quem Nós Somos</a>
          <a href="#onde-estamos">Onde Estamos</a>
          <a href="#areas">Áreas de Atuação</a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const address = "Rua Chile 658 – Nações Unidas – Sabará, Minas Gerais";
  const whatsappOffice = "https://wa.me/553182970216";

  return (
    <div className="page">
      <Header />
      <main>
        <section className="section hero" id="inicio">
          <div className="hero-features">
            <div className="hero-feature">
              <div className="hf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M6 20l6-12 6 12H6z" stroke={palette.goldAlt} strokeWidth="1.5" />
                </svg>
              </div>
              <div className="hf-title">Experiência</div>
              <div className="hf-sub">Anos de atuação em diversas áreas do direito</div>
            </div>
            <div className="hero-feature">
              <div className="hf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" stroke={palette.goldAlt} strokeWidth="1.5" />
                </svg>
              </div>
              <div className="hf-title">Confiança</div>
              <div className="hf-sub">Relacionamento transparente e ético com nossos clientes</div>
            </div>
            <div className="hero-feature">
              <div className="hf-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M5 7h14M5 12h14M5 17h10" stroke={palette.goldAlt} strokeWidth="1.5" />
                </svg>
              </div>
              <div className="hf-title">Dedicação</div>
              <div className="hf-sub">Atenção personalizada a cada caso</div>
            </div>
          </div>
          <div className="logo crest">
            <img
              src="/Logo%20escritorio.png?v=3"
              alt="Bomtempo & Ferreira Advocacia"
              className="crest-logo"
              data-try="png"
              onError={(e) => {
                const el = e.currentTarget;
                if (el.dataset.try === "png") {
                  el.src = "/Logo%20escritorio.jpg";
                  el.dataset.try = "jpg";
                  return;
                }
                el.style.display = "none";
                const next = el.nextElementSibling;
                if (next) next.style.display = "block";
              }}
            />
            <svg className="crest-fallback" width="160" height="120" viewBox="0 0 160 120" fill="none" style={{display: "none"}}>
              <rect x="20" y="20" width="120" height="80" rx="10" stroke={palette.goldAlt} strokeWidth="2"/>
              <text x="80" y="70" fill={palette.goldAlt} fontFamily="Playfair Display" fontSize="42" textAnchor="middle">BF</text>
            </svg>
          </div>
          <h1 className="hero-title">Bomtempo & Ferreira</h1>
          <div className="hero-sub">Advocacia</div>
          <div className="hero-quote">Compromisso com a Justiça, Excelência na Advocacia.</div>
          <p className="hero-desc">Oferecemos assessoria jurídica especializada com ética, responsabilidade e dedicação. Nossa experiência e comprometimento garantem a defesa eficaz dos seus direitos.</p>
        </section>



        <section className="section cta">
          <h2 className="cta-title">Precisa de Assessoria Jurídica?</h2>
          <p className="cta-sub">Nossa equipe está pronta para analisar seu caso e oferecer a melhor solução jurídica. Entre em contato conosco para uma consulta.</p>
          <a className="btn btn-cta" href={whatsappOffice} target="_blank" rel="noreferrer">ENTRE EM CONTATO</a>
        </section>

        <section className="section areas" id="areas">
          <h2 className="section-title">Áreas de Atuação</h2>
          <p className="areas-desc">Oferecemos assessoria jurídica especializada em diversas áreas do direito, sempre com foco na excelência e na defesa eficaz dos seus interesses.</p>
          <div className="areas-grid">
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 7h12v10H6z" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Direito Civil</h3>
              </div>
              <p className="service-desc">Atuação em contratos, responsabilidade civil, cobranças, danos morais e materiais.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Elaboração e revisão de contratos</li>
                <li>Ações de cobrança e execução</li>
                <li>Responsabilidade civil e danos</li>
                <li>Direitos reais e propriedade</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 6h14v12H5z" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Direito Trabalhista</h3>
              </div>
              <p className="service-desc">Defesa dos direitos de trabalhadores e empregadores, ações de rescisão, verbas trabalhistas e assédio.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Rescisões contratuais</li>
                <li>Verbas trabalhistas</li>
                <li>Assédio moral e sexual</li>
                <li>Acordos trabalhistas</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 18h12M8 6h8l2 4H6l2-4z" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Direito Previdenciário</h3>
              </div>
              <p className="service-desc">Aposentadorias, revisões, benefícios por incapacidade e outros direitos junto ao INSS.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Aposentadorias e pensões</li>
                <li>Benefícios por incapacidade</li>
                <li>Revisões de benefícios</li>
                <li>Recursos administrativos</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="7" r="3.5" stroke="#6bbf44" strokeWidth="1.5" />
                    <path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Direito de Família</h3>
              </div>
              <p className="service-desc">Divórcios, guarda de filhos, pensão alimentícia, inventários e partilhas.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Divórcios consensuais e litigiosos</li>
                <li>Guarda e visitação</li>
                <li>Pensão alimentícia</li>
                <li>Inventários e partilhas</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6 7h12v10H6z" stroke="#6bbf44" strokeWidth="1.5" />
                    <path d="M8 9h8M8 12h8M8 15h8" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Direito do Consumidor</h3>
              </div>
              <p className="service-desc">Defesa dos consumidores em relações de consumo, cobranças indevidas e falhas na prestação de serviços.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Relações de consumo</li>
                <li>Cobranças indevidas</li>
                <li>Falhas na prestação de serviços</li>
                <li>Direitos do consumidor</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
            <article className="service-card">
              <div className="service-top">
                <div className="service-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M4 10l8-6 8 6v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z" stroke="#6bbf44" strokeWidth="1.5" />
                    <path d="M10 20v-6h4v6" stroke="#6bbf44" strokeWidth="1.5" />
                  </svg>
                </div>
                <h3 className="service-title">Locação de Imóveis</h3>
              </div>
              <p className="service-desc">Contratos de locação, despejo, revisão de aluguel e direitos locatícios.</p>
              <div className="service-sub">Principais serviços:</div>
              <ul className="service-list">
                <li>Contratos de locação residencial e comercial</li>
                <li>Ações de despejo e cobrança</li>
                <li>Revisão e reajuste de aluguel</li>
                <li>Direitos e deveres de locadores e locatários</li>
              </ul>
              <a href="#" className="btn btn-more">SAIBA MAIS</a>
            </article>
          </div>
        </section>

        <section className="section about" id="quem-nos-somos">
          <h2 className="section-title title-underline">Quem Nós Somos</h2>
          <div className="about-text">
            <p>O escritório <span className="gold-strong">Bomtempo & Ferreira</span> atua com ética, responsabilidade e excelência, oferecendo assessoria jurídica em diversas áreas do Direito.</p>
            <p>Com sede em <span className="gold-strong">Nações Unidas – Sabará/MG</span>, nosso time preza pela transparência, comprometimento e atenção personalizada a cada caso. Acreditamos que cada cliente merece um atendimento diferenciado e soluções jurídicas eficazes.</p>
            <p>Nossa experiência e dedicação nos permitem oferecer um serviço de qualidade superior, sempre pautado nos mais altos padrões éticos da advocacia brasileira.</p>
          </div>
          <h3 className="principles-title">Nossos Princípios</h3>
          <div className="principles-grid">
            <div className="principle-card">
              <div className="principle-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3l9 6-9 6-9-6 9-6z" stroke={palette.gold} strokeWidth="1.5"/></svg>
              </div>
              <div className="principle-title">Ética</div>
              <div className="principle-sub">Conduta profissional irrepreensível em todas as nossas ações</div>
            </div>
            <div className="principle-card">
              <div className="principle-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5v14" stroke={palette.gold} strokeWidth="1.5"/></svg>
              </div>
              <div className="principle-title">Excelência</div>
              <div className="principle-sub">Busca constante pela melhor solução jurídica para cada caso</div>
            </div>
          </div>
          <div className="crest">
            <img
              src="/Logo%20escritorio.png?v=3"
              alt="Bomtempo & Ferreira Advocacia"
              className="crest-logo"
              data-try="png"
              onError={(e) => {
                const el = e.currentTarget;
                if (el.dataset.try === "png") {
                  el.src = "/Logo%20escritorio.jpg";
                  el.dataset.try = "jpg";
                  return;
                }
                el.style.display = "none";
                const next = el.nextElementSibling;
                if (next) next.style.display = "block";
              }}
            />
            <svg className="crest-fallback" width="200" height="140" viewBox="0 0 200 140" fill="none" style={{display: "none"}}>
              <rect x="20" y="20" width="160" height="100" rx="12" stroke={palette.goldAlt} strokeWidth="2.5"/>
              <text x="100" y="85" fill={palette.goldAlt} fontFamily="Playfair Display" fontSize="56" textAnchor="middle">BF</text>
            </svg>
          </div>
        </section>

        <section className="section location-contact" id="onde-estamos">
          <div id="formas-de-contato" style={{position:'absolute', marginTop:'-100px'}}></div>
          <div className="container-2col">
            <div className="info-col">
              <h2 className="section-title-left">Localização e Contato</h2>
              <p className="section-subtitle-left">
                Entre em contato conosco para agendar uma consulta ou esclarecer suas dúvidas. Estamos prontos para ajudá-lo com a melhor assessoria jurídica.
              </p>

              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-icon-box"><IconPhone /></div>
                  <div className="contact-content">
                    <h3 className="contact-title">Contato Oficial</h3>
                    <div className="contact-text">
                      <div>Telefone: +55 31 8297-0216</div>
                      <div>Atendimento Personalizado</div>
                    </div>
                    <div className="contact-actions">
                      <a className="btn-small-green" href={whatsappOffice} target="_blank" rel="noreferrer">
                        WhatsApp Oficial
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box"><IconPin /></div>
                  <div className="contact-content">
                    <h3 className="contact-title">Localização</h3>
                    <div className="contact-text">
                      <div>Rua Chile 658 – Nações Unidas</div>
                      <div>Sabará, Minas Gerais, Brasil</div>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box"><IconPerson /></div>
                  <div className="contact-content">
                    <h3 className="contact-title">Drª Izabel</h3>
                    <div className="contact-text">
                      <div>Advogado do Escritório</div>
                    </div>
                    <div className="contact-actions">
                      <a className="link-gold" href="mailto:draizabelbomtempo@gmail.com">draizabelbomtempo@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box"><IconPerson /></div>
                  <div className="contact-content">
                    <h3 className="contact-title">Dr. César</h3>
                    <div className="contact-text">
                      <div>Advogado do Escritório</div>
                    </div>
                    <div className="contact-actions">
                      <a className="link-gold" href="mailto:cesar.hsf@gmail.com">cesar.hsf@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon-box"><IconClock /></div>
                  <div className="contact-content">
                    <h3 className="contact-title">Horário de Atendimento</h3>
                    <div className="contact-text">
                      <div>Segunda a Sexta: 09:00 às 17:00</div>
                      <div>Sábado e Domingo: Fechado</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-col">
              <iframe 
                title="Mapa de Localização"
                width="100%" 
                height="100%" 
                style={{border:0, minHeight: '100%', filter: 'invert(90%) hue-rotate(180deg) contrast(1.2)'}}
                loading="lazy" 
                allowFullScreen 
                src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Voltar ao topo</button>
      <Footer />
    </div>
  );
}
