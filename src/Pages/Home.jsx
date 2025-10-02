import React, { useState } from "react";
import "../Styles/Home.css";
export default function Home() {
  const [activeTab, setActiveTab] = useState("power");
  return (
    <div className="home-container">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">
          <img src="dataflow.png" alt="DataFlow Logo" />
          <span className="logo-text">DATAFLOW</span>

          <img src="calculadora.png" alt="Calculator Icon" className="calculator-icon" />
          <a href="/" className="calculator-link">Calculadora</a>
        </div>
      </header>

      {/* TABS */}
      <nav className="tabs">
        <button
          className={`tab-item ${activeTab === "power" ? "active" : ""}`}
          onClick={() => setActiveTab("power")}
          type="button"
        >
          <span className="tab-icon">⚡</span>
          Conversión de Potencia
        </button>

        <a
          className="tab-item"
          href="#"
          onClick={(e) => e.preventDefault()}
        >
          <span className="tab-icon">📶</span>
          Dimensionamiento de Red
        </a>
      </nav>

      {/* CONTENT */}
      {activeTab === "power" && (
        <main className="content">
          {/* Module Header */}
          <section className="module">
            <div className="module-header">
              <span className="module-badge">⚡</span>
              <h2>Módulo 1: Conversión de Potencia</h2>
            </div>
            <p className="module-subtitle">
              Herramientas para conversión entre dB, dBm, W y cálculos relacionados con potencia de RF
            </p>

            {/* Cards */}
            <div className="cards">
              <Card
                title="Desde dB"
                subtitle="Decibeles (referencia 1W)"
                placeholder="Ej: 30"
                button="Calcular"
              />

              <Card
                title="Desde dBm"
                subtitle="Decibeles-miliwatios"
                placeholder="Ej: 20"
                button="Calcular"
              />

              <Card
                title="Desde Watts"
                subtitle="Potencia en vatios"
                placeholder="Ej: 1"
                button="Calcular"
              />
            </div>

            {/* Reference Table */}
            <div className="ref-table-wrapper">
              <h3>Tabla de Referencia</h3>
              <p className="ref-caption">Conversiones comunes en telecomunicaciones</p>
              <div className="table-scroll">
                <table className="ref-table">
                  <thead>
                    <tr>
                      <th>dBm</th>
                      <th>mW</th>
                      <th>W</th>
                      <th>Aplicación</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>-30</td>
                      <td>0.001</td>
                      <td>0.000001</td>
                      <td>Sensibilidad típica WiFi</td>
                    </tr>
                    <tr>
                      <td>0</td>
                      <td>1</td>
                      <td>0.001</td>
                      <td>Referencia (1 mW)</td>
                    </tr>
                    <tr>
                      <td>20</td>
                      <td>100</td>
                      <td>0.1</td>
                      <td>Potencia típica WiFi</td>
                    </tr>
                    <tr>
                      <td>30</td>
                      <td>1000</td>
                      <td>1</td>
                      <td>1 Watt</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

function Card({ title, subtitle, placeholder, button }) {
  return (
    <div className="card">
      <h4 className="card-title">{title}</h4>
      <p className="card-subtitle">{subtitle}</p>
      <div className="card-form">
        <label className="sr-only">{title}</label>
        <input className="input" placeholder={placeholder} />
        <button className="btn">
          <span className="btn-icon">🧮</span>
          {button}
        </button>
      </div>
    </div>
  );
}
