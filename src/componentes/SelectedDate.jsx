import React, { useState, useEffect } from "react";

const SelectedDate = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    // Se actualiza cada segundo
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Nombres de días en español
  const dias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const nombreDia = dias[currentDate.getDay()];

  // Formato de fecha (dd.mm)
  const dia = currentDate.getDate().toString().padStart(2, "0");
  const mes = (currentDate.getMonth() + 1).toString().padStart(2, "0");
  const fechaFormateada = `${dia}.${mes}`;

  // Calcula hora actual y +1h30
  const horaInicio = currentDate.getHours().toString().padStart(2, "0");
  const minutosInicio = currentDate.getMinutes().toString().padStart(2, "0");

  const horaFinObj = new Date(currentDate.getTime() + 90 * 60000);
  const horaFin = horaFinObj.getHours().toString().padStart(2, "0");
  const minutosFin = horaFinObj.getMinutes().toString().padStart(2, "0");

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <small className="text-black-50" style={{  fontSize: "0.8em" }}>Selecciona tu fecha</small>
      <h5 className="text-black" style={{ margin: "0.2em 0", fontWeight: "700" }}>
        {nombreDia} {fechaFormateada}
      </h5>
      <small style={{ color: "#555", fontWeight: "500" }}>
        {horaInicio}:{minutosInicio} - {horaFin}:{minutosFin}
      </small>
    </div>
  );
};

export default SelectedDate;
