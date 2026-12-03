
function Cabecalho() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            Meu Perfil Acadêmico
          </a>

          <div className="navbar-nav ms-auto">
            <a className="nav-link active" href="#inicio">
              Início
            </a>

            <a className="nav-link" href="#sobre">
              Sobre mim
            </a>

            <a className="nav-link" href="#objetivos">
              Objetivos
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Cabecalho;
