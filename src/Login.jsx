import "./estilos.css";

export default function Login() {
  return (
    <>
      <h1>Inicio de sesion</h1>

      <div className="container">
        <div className="logo">
          <img className="logo_img" src="/img/inicio.png" alt="logo" />
        </div>

        <form className="form">
          <div className="form__usuario">
            <label>Usuario</label>
            <input type="text" className="usuario" />
          </div>

          <div className="form__clave">
            <label>Contraseña</label>
            <input id="clave" type="password" className="clave" />

            <span id="ver" className="ver_clave">
              <i id="icono" className="fas fa-eye"></i>
            </span>
          </div>

          <div className="form__boton">
            <button className="boton">Ingresar</button>
          </div>
        </form>
      </div>
    </>
  );
}
