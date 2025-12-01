import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dash-container">
      <header className="dash-header">
        <h2>Bienvenido 👋</h2>
      </header>

      <div className="dash-content">
        <div className="card card-blue">
          <h3>Mi Perfil</h3>
          <p>Revisa tus datos personales.</p>
        </div>

        <div className="card card-green">
          <h3>Mis Cursos</h3>
          <p>Consulta tus materias activas.</p>
        </div>

        <div className="card card-yellow">
          <h3>Notificaciones</h3>
          <p>Mensajes importantes recientes.</p>
        </div>
      </div>
    </div>
  );
}
