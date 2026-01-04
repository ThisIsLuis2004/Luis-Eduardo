import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Details from './components/Details';
import RSVP from './components/RSVP';
import { Heart, Loader2, AlertCircle } from 'lucide-react';
import { Guest } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [guest, setGuest] = useState<Guest | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGuestData = async () => {
      try {
        // Get Name from URL search params
        const params = new URLSearchParams(window.location.search);
        const nameParam = params.get('nombre');

        if (!nameParam) {
           setError('Esta invitación es personal. Por favor utiliza el enlace personalizado que te enviamos para ver tu invitación.');
           setLoading(false);
           return;
        }

        const apiUrl = `https://script.google.com/macros/s/AKfycbw1Grd6qzZBPZDItJ92vDjlaAOX5zqcXI-gQo39dDP3P4fW0KvQCS_FOsnbAS8WLzWpFw/exec?nombre=${encodeURIComponent(nameParam)}`;
           
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.result === 'success') {
            setGuest({
            id: nameParam,
            name: data.nombreCompleto,
            passes: data.invitados
            });
        } else {
            // Covers 'not_found' and other API errors
            setError('Lo sentimos, no encontramos una invitación válida con este enlace.');
        }

      } catch (err) {
        console.error("Failed to fetch guest data", err);
        setError('Hubo un problema de conexión al verificar tu invitación. Por favor intenta recargar.');
      } finally {
        setLoading(false);
      }
    };

    fetchGuestData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-wedding-50 flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-wedding-400 animate-spin mb-4" />
        <p className="text-wedding-600 font-serif italic text-lg">Cargando invitación...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-wedding-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md border border-wedding-200">
          <AlertCircle className="w-12 h-12 text-wedding-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-wedding-800 mb-2">Enlace Requerido</h2>
          <p className="text-wedding-600 mb-6">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-wedding-200 selection:text-wedding-900 animate-fade-in">
      <Hero />
      
      <main className="flex-grow">
        <div className="relative bg-white shadow-2xl max-w-6xl mx-auto -mt-20 md:-mt-32 rounded-t-3xl md:rounded-3xl z-20 mb-20 pb-12 overflow-hidden border-t border-wedding-100">
          
          {/* Decorative Top Border */}
          <div className="h-2 bg-gradient-to-r from-wedding-200 via-wedding-400 to-wedding-200"></div>

          {/* Intro Text */}
          <section className="text-center py-16 px-6 md:px-12">
            <Heart className="w-8 h-8 text-wedding-400 mx-auto mb-6 fill-current opacity-50" />
            
            {guest && (
              <div className="space-y-6 mb-8 animate-fade-in">
                 <p className="text-wedding-500 font-sans uppercase tracking-[0.2em] text-xs md:text-sm">
                   Apreciable
                 </p>
                 <h2 className="text-5xl md:text-7xl font-script text-wedding-800 leading-tight drop-shadow-sm px-2">
                   {guest.name}
                 </h2>
                 <div className="flex justify-center mt-6 mb-4">
                   <div className="inline-block bg-wedding-50 border-y-2 border-wedding-200 px-6 py-4 mx-auto">
                     <p className="text-wedding-700 font-serif text-lg md:text-xl italic">
                       Esta invitación es válida para <strong className="text-wedding-900 font-medium">{guest.passes} {guest.passes === 1 ? 'persona' : 'personas'}</strong>
                     </p>
                   </div>
                 </div>
              </div>
            )}

            <p className="max-w-2xl mx-auto text-wedding-600 leading-relaxed text-lg mt-8">
              El amor es paciente, es bondadoso. El amor no tiene envidia, no es jactancioso, no se envanece. 
              Tenemos el honor de invitarte a celebrar el comienzo de nuestra nueva vida juntos.
            </p>
          </section>

          {/* Countdown */}
          <section className="bg-wedding-50 py-10 border-y border-wedding-100">
            <h3 className="text-center text-wedding-500 uppercase tracking-widest text-sm mb-4">
              Solo faltan
            </h3>
            <Countdown targetDate="2025-11-15T16:00:00" />
          </section>

          {/* Details */}
          <Details />

          {/* Divider */}
          <div className="flex items-center justify-center py-8">
             <div className="h-px bg-wedding-200 w-24"></div>
             <span className="font-script text-3xl text-wedding-400 px-4">M & A</span>
             <div className="h-px bg-wedding-200 w-24"></div>
          </div>

          {/* Gallery Placeholder / Quote */}
          <section className="py-12 px-4 relative">
             <div className="absolute inset-0 bg-wedding-50 transform -skew-y-2 z-0"></div>
             <div className="relative z-10 max-w-4xl mx-auto text-center">
               <blockquote className="font-serif text-2xl md:text-3xl text-wedding-700 italic">
                 "Te amo no solo por lo que eres, sino por lo que soy cuando estoy contigo."
               </blockquote>
               <p className="mt-4 text-wedding-500 font-sans uppercase text-sm tracking-widest">— Roy Croft</p>
             </div>
          </section>

          {/* RSVP */}
          <section id="rsvp" className="py-20 px-4">
            <div className="bg-wedding-50 rounded-2xl p-8 md:p-12 shadow-inner max-w-2xl mx-auto border border-wedding-200">
              <RSVP guest={guest} />
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-wedding-900 text-wedding-100 py-12 text-center">
        <h2 className="font-script text-5xl mb-6">Mildred & Antonio</h2>
        <p className="uppercase tracking-widest text-xs opacity-70 mb-8">
          15 de Noviembre de 2025
        </p>
        <p className="text-sm font-serif italic opacity-50">
          Con amor, esperamos verte ahí.
        </p>
      </footer>
    </div>
  );
};

export default App;