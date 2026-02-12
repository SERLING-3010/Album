import { useState } from "react";
import "./App.css";

function App() {

  const [jugador, setJugador] = useState(null);

  return (
    <div>

      <div className="container">

        <div className="box" onClick={() => setJugador("Cristiano Ronaldo - DC, Portugal")}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_against_Persepolis%2C_September_2023_%28cropped%29.jpg" alt="Cristiano" />
          <h2>Cristiano Ronaldo</h2>
          
        </div>

        <div className="box" onClick={() => setJugador("Mbappe - DC, Francia")}>
          <img src="https://media.revistagq.com/photos/6758052ac4ede5800837a2ab/1:1/w_1498,h_1498,c_limit/blanche_mbappe.jpg" alt="Mbappe" />
          <h2>Mbappe</h2>
          
        </div>

        <div className="box" onClick={() => setJugador("Vinicius Jr - EI, Brazil")}>
          <img src="https://pictures.tribuna.com/image/701a4441-8839-4aac-bea9-828d50b165a4?width=1920&quality=70" alt="Vinicius" />
          <h2>Vinicius Jr</h2>
          
        </div>

      </div>

      {jugador && (
        <div style={{ textAlign: "center", marginTop: "30px", color: "white" }}>
          <h2>Detalles</h2>
          <p>{jugador}</p>
          <button onClick={() => setJugador(null)}>Cerrar</button>
        </div>
      )}

    </div>
  );
}

export default App;
