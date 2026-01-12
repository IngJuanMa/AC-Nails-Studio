import React, { useState } from "react";

export default function BookingModal() {
    const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", time: "" });

    // REEMPLAZA ESTE NÚMERO: Usa el código de país + número sin espacios (ej: 573001234567)
    const TU_NUMERO_WHATSAPP = "573215813956"; 

    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        // 1. Construir el cuerpo del mensaje
        const mensaje = 
            `*Nueva Reserva*%0A` + // %0A es un salto de línea
            `--------------------------%0A` +
            `👤 *Nombre:* ${form.name}%0A` +
            `📞 *WhatsApp:* ${form.phone}%0A` +
            `💅 *Servicio:* ${form.service}%0A` +
            `📅 *Fecha:* ${form.date}%0A` +
            `⏰ *Hora:* ${form.time}%0A%0A` +
            `_Enviado desde el sitio web_`;

        // 2. Crear el link de WhatsApp
        const whatsappUrl = `https://wa.me/${TU_NUMERO_WHATSAPP}?text=${mensaje}`;

        // 3. Abrir WhatsApp en una nueva pestaña
        window.open(whatsappUrl, "_blank");

        // --- Lógica original para cerrar el modal ---
        if (typeof window !== "undefined" && window.bootstrap) {
            const modalEl = document.getElementById("bookingModal");
            const bsModal = window.bootstrap.Modal.getInstance(modalEl) || new window.bootstrap.Modal(modalEl);
            bsModal.hide();
        }

        alert("¡Redirigiendo a WhatsApp para confirmar tu reserva!");
        setForm({ name: "", phone: "", service: "", date: "", time: "" });
    }

    return (
        <div className="modal fade" id="bookingModal" tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered">
                <form className="modal-content bg-dark text-white" onSubmit={handleSubmit}>
                    <div className="modal-header border-0">
                        <h5 className="modal-title text-gold">Reservar cita</h5>
                        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-2">
                            <label className="form-label">Nombre</label>
                            <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
                        </div>
                        <div className="mb-2">
                            <label className="form-label">Teléfono / WhatsApp de contacto</label>
                            <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="Ej: +57 300..." required />
                        </div>
                        <div className="mb-2">
                            <label className="form-label">Servicio</label>
                            <select name="service" value={form.service} onChange={handleChange} className="form-select" required>
                                <option value="">Selecciona</option>
                                <option>Manicure clásico</option>
                                <option>Semipermanente</option>
                                <option>Diseño personalizado</option>
                            </select>
                        </div>
                        <div className="row g-2">
                            <div className="col-6">
                                <label className="form-label">Fecha</label>
                                <input name="date" value={form.date} onChange={handleChange} type="date" className="form-control" required />
                            </div>
                            <div className="col-6">
                                <label className="form-label">Hora</label>
                                <input name="time" value={form.time} onChange={handleChange} type="time" className="form-control" required />
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer border-0">
                        <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
                        <button type="submit" className="btn bg-gold">Enviar a WhatsApp</button>
                    </div>
                </form>
            </div>
        </div>
    );
}