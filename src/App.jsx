import fondo from "./assets/fondo.jpg";

function App() {
  return (
    <div style={styles.body}>
      <div style={styles.contenedor}>
        
        <h1 style={styles.universidad}>
          Universidad Politécnica de Atlacomulco
        </h1>

        <h2>Ingeniería en Sistemas Computacionales</h2>
        <h2>Programación Web</h2>

        <h3>Unidad 3. Programación del lado del cliente (JavaScript - React)</h3>

        <h3>
          Tema: <span style={{ fontWeight: "normal" }}>Implementación de Frameworks</span>
        </h3>

        <h3 style={styles.nombre}>
          Yaquelin Dávila Yáñez (2231100754)
        </h3>

        <p style={{ marginTop: "40px" }}>
          Atlacomulco, México. 21 de Febrero de 2026
        </p>

      </div>
    </div>
  );
}

const styles = {
  body: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundImage: `url(${fondo})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  contenedor: {
    textAlign: "center",
    border: "5px solid orange",
    padding: "50px",
    borderRadius: "10px",
    width: "80%",
    backgroundColor: "rgba(255, 255, 255, 0.85)"
  },
  universidad: {
    color: "green",
    fontSize: "32px",
    marginBottom: "20px"
  },
  nombre: {
    marginTop: "30px"
  }
};

export default App;