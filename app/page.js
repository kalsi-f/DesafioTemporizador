"use client"

import { useState, useEffect } from "react";
import data from "./datos/pruebas.json";  

// Función que calcula la diferencia entre dos fechas en días, horas, minutos y segundos
function calcularTiempoRestante(fechaObjetivo, ahora) {
  const diferencia = fechaObjetivo - ahora;

  if (diferencia <= 0) {
    return null; // ya pasó la fecha
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  return { dias, horas, minutos, segundos };
}

export default function Page() {
  const [pruebas, setPruebas] = useState([]);

  useEffect(() => {
    const actualizar = () => {
      const ahora = new Date();

      const pendientes = data.tests
        .map((p) => {
          const fecha = new Date(p.testDate);
          const tiempo = calcularTiempoRestante(fecha, ahora);

          if (!tiempo) return null; // si ya pasó no la muestro

          return {
            id: p.subjectId,
            codigo: p.subjectId,
            materia: p.subjectName,
            fecha: fecha,
            dias: tiempo.dias,
            horas: tiempo.horas,
            minutos: tiempo.minutos,
            segundos: tiempo.segundos
          };
        })
        .filter((p) => p !== null) // quito las pasadas
        .sort((a, b) => a.fecha - b.fecha); // ordeno por fecha más cercana

      setPruebas(pendientes);
    };

    actualizar(); 
    const intervalo = setInterval(actualizar, 1000);

    return () => clearInterval(intervalo);
  }, []);

  // función para que horas/minutos/segundos siempre tengan dos dígitos
  const formatoDosDigitos = (num) => (num < 10 ? "0" + num : num);

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1>{data.pageTitle || "Mis Pruebas"}</h1>

      {pruebas.length > 0 ? (
        pruebas.map((p) => (
          <div
            key={p.id}
            style={{
              marginBottom: "15px",
              fontSize: "1.3rem",
              fontWeight: "bold",
            }}
          >
            <span style={{ marginRight: "10px" }}>{p.codigo}</span>
            <span style={{ marginRight: "10px" }}>{p.materia}</span>
            <span style={{ color: p.dias < 7 ? "red" : "black" }}>
              {p.dias} días {formatoDosDigitos(p.horas)}:
              {formatoDosDigitos(p.minutos)}:
              {formatoDosDigitos(p.segundos)}
            </span>
          </div>
        ))
      ) : (
        <p>No hay pruebas pendientes!!! </p>
      )}
    </div>
  );
}

