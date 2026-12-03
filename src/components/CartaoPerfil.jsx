
function CartaoPerfil() {
  return (
    <main className="container my-5" id="inicio">
      <div className="row justify-content-center">
        <div className="col-md-9 col-lg-8">

          <div className="card shadow border-0">
            <div className="card-body p-4">

              <div className="text-center mb-4">
                <img src="/foto-perfil.jpeg" alt="Fotografia de perfil" className="foto-perfil mx-auto mb-3"/>

                <h1 className="card-title fw-bold">
                  Olá! Seja bem-vindo(a)!
                </h1>

                <p className="text-muted">
                  Conheça um pouco sobre meu perfil acadêmico.
                </p>
              </div>

              <div className="alert alert-primary" role="alert">
                Eduarda Ivos Saraiva - Estudante de Ensino Médio e do Curso Técnico em Informática.
              </div>

              <section id="sobre" className="mb-4">
                <h2 className="h4 fw-bold">Sobre mim</h2>

                <p>
                  Sou uma estudante interessada em tecnologia,
                  conhecimento e aprendizagem. Gosto de explorar
                  diferentes áreas, desenvolver habilidades e
                  participar de atividades acadêmicas.
                </p>
              </section>

              <section className="mb-4">
                <h2 className="h4 fw-bold">Áreas de interesse</h2>

                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="p-3 bg-light rounded h-100">
                      <h3 className="h6 fw-bold"> Tecnologia</h3>
                      <p className="mb-0">
                        Programação e desenvolvimento web.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="p-3 bg-light rounded h-100">
                      <h3 className="h6 fw-bold"> Ciências</h3>
                      <p className="mb-0">
                        Ciências da natureza e pesquisa.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="p-3 bg-light rounded h-100">
                      <h3 className="h6 fw-bold"> Educação</h3>
                      <p className="mb-0">
                        Leitura, estudos e novos conhecimentos.
                      </p>
                    </div>
                  </div>

                  <div className="col-sm-6">
                    <div className="p-3 bg-light rounded h-100">
                      <h3 className="h6 fw-bold"> Desenvolvimento</h3>
                      <p className="mb-0">
                        Aprimoramento pessoal e acadêmico.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="objetivos" className="mb-4">
                <h2 className="h4 fw-bold">Meus objetivos</h2>

                <p>
                  Continuar aprendendo, desenvolver projetos,
                  ampliar meus conhecimentos e construir uma
                  trajetória acadêmica e profissional.
                </p>
              </section>

              <div className="text-center">
                <a href="#inicio" className="btn btn-primary">
                  Voltar ao início
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default CartaoPerfil;
