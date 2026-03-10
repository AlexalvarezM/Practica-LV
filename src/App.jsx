import { useState } from "react";
import "./App.css";

function App() {
  const [horas, setHoras] = useState("");
  const [pagoHora, setPagoHora] = useState("");
  const [salario, setSalario] = useState(null);

  const calcularSalario = () => {
    const horasNum = parseFloat(horas);
    const pagoNum = parseFloat(pagoHora);

    if (isNaN(horasNum) || isNaN(pagoNum)) {
      alert("Ingrese valores válidos");
      return;
    }

    const salarioTotal = horasNum * pagoNum;
    setSalario(salarioTotal);
  };

  return (
    <div className="background">

      <div className="card">

        <h1 className="titulo">💼 Calculadora de Salario</h1>

        <div className="input-group">
          <input
            type="number"
            placeholder="Horas trabajadas"
            value={horas}
            onChange={(e) => setHoras(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="number"
            placeholder="Pago por hora ($)"
            value={pagoHora}
            onChange={(e) => setPagoHora(e.target.value)}
          />
        </div>

        <button onClick={calcularSalario} className="btn">
          Calcular salario
        </button>

        {salario !== null && (
          <div className="resultado">
            💰 Salario mensual: <span>${salario.toFixed(2)}</span>
          </div>
        )}

      </div>

    </div>
  );
}

export default App;