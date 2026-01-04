import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, Ticket, MessageSquare, User, Loader2 } from 'lucide-react';
import { Guest } from '../types';

interface RSVPProps {
  guest?: Guest | null;
}

const RSVP: React.FC<RSVPProps> = ({ guest }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    guests: '1',
    message: '',
  });

  // Update form data when guest prop changes
  useEffect(() => {
    if (guest) {
      setFormData(prev => ({
        ...prev,
        name: guest.name,
        guests: String(Math.min(Number(prev.guests) || 1, guest.passes))
      }));
    }
  }, [guest]);

  const maxGuests = guest ? guest.passes : 5;
  const guestOptions = Array.from({ length: maxGuests }, (_, i) => i + 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const apiUrl = "https://script.google.com/macros/s/AKfycbw1Grd6qzZBPZDItJ92vDjlaAOX5zqcXI-gQo39dDP3P4fW0KvQCS_FOsnbAS8WLzWpFw/exec";

    try {
      const payload = new URLSearchParams();
      // Use guest.id (the URL param) if available to match the exact record, otherwise the typed name
      payload.append('nombre', guest ? guest.id : formData.name);
      payload.append('pases_confirmados', formData.guests);
      payload.append('mensaje', formData.message);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload.toString(),
      });

      const data = await response.json();

      if (data.result === 'success') {
        setIsSubmitted(true);
      } else {
        alert("Hubo un inconveniente al procesar tu confirmación. Por favor intenta nuevamente.");
      }

    } catch (error) {
      console.error("Error submitting RSVP", error);
      alert("Hubo un error de conexión. Por favor verifica tu internet e intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-16 px-6 bg-wedding-50 rounded-2xl border border-wedding-200 animate-fade-in shadow-sm">
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-full shadow-md">
            <CheckCircle className="w-16 h-16 text-wedding-500" strokeWidth={1.5} />
          </div>
        </div>
        <h3 className="text-3xl font-script text-wedding-800 mb-4">¡Muchas Gracias!</h3>
        <p className="text-wedding-700 font-serif text-lg mb-2">Tu asistencia ha sido confirmada.</p>
        <p className="text-wedding-500 text-sm mb-8 italic">Nos llena de alegría saber que nos acompañarás en este día tan especial.</p>
        
        <div className="inline-block h-px w-24 bg-wedding-300 mb-8"></div>
        
        <div>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="text-xs uppercase tracking-widest text-wedding-400 hover:text-wedding-700 transition-colors border-b border-transparent hover:border-wedding-400 pb-1"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-serif text-wedding-800 mb-2">Confirmar Asistencia</h3>
        <p className="text-wedding-600 italic text-sm">Por favor, confirma tu asistencia antes del 1 de Octubre</p>
      </div>

      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-wedding-700 mb-1 uppercase tracking-wide flex items-center gap-2">
          <User className="w-4 h-4" />
          Nombre
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          readOnly={!!guest}
          className={`block w-full px-4 py-3 border border-wedding-200 rounded-md shadow-sm text-wedding-800 transition-all outline-none ${guest ? 'bg-wedding-50 cursor-default text-wedding-600 font-medium' : 'bg-white focus:ring-1 focus:ring-wedding-400 focus:border-wedding-400 placeholder-wedding-300'}`}
          placeholder="Nombre completo"
        />
      </div>

      {/* Guests Count Selection */}
      <div>
        <label htmlFor="guests" className="block text-sm font-medium text-wedding-700 mb-1 uppercase tracking-wide flex items-center gap-2">
          <Ticket className="w-4 h-4" />
          Pases a confirmar
        </label>
        <div className="relative">
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="block w-full px-4 py-3 bg-white border border-wedding-200 rounded-md shadow-sm focus:ring-1 focus:ring-wedding-400 focus:border-wedding-400 text-wedding-800 transition-all outline-none appearance-none"
          >
            {guestOptions.map(num => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Pase' : 'Pases'}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-wedding-500">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <p className="text-xs text-wedding-500 mt-2 text-right">
          {guest 
            ? `Total asignado: ${guest.passes}` 
            : 'Selecciona el número de asistentes'}
        </p>
      </div>

      {/* Optional Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-wedding-700 mb-1 uppercase tracking-wide flex items-center gap-2">
          <MessageSquare className="w-4 h-4" />
          Mensaje (Opcional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className="block w-full px-4 py-3 bg-white border border-wedding-200 rounded-md shadow-sm focus:ring-1 focus:ring-wedding-400 focus:border-wedding-400 text-wedding-800 placeholder-wedding-300 transition-all outline-none resize-none"
          placeholder="Escribe un mensaje para los novios..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex justify-center items-center px-6 py-4 border border-transparent text-base font-medium rounded-md text-white bg-wedding-600 hover:bg-wedding-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-wedding-500 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mt-8 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:transform-none"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            <span className="uppercase tracking-wide">Enviando...</span>
          </>
        ) : (
          <>
            <span className="mr-2 uppercase tracking-wide">Confirmar Asistencia</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};

export default RSVP;