import React from 'react';
import { MapPin, Clock, Calendar, Music } from 'lucide-react';

const Details: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Ceremony */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-wedding-100 flex items-center justify-center mb-2">
              <div className="w-12 h-12 rounded-full border border-wedding-400 flex items-center justify-center">
                <Music className="w-6 h-6 text-wedding-600" />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-wedding-800">Ceremonia Religiosa</h3>
            <div className="w-12 h-0.5 bg-wedding-300 my-2"></div>
            <div className="space-y-2 text-wedding-600">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="font-semibold">Sábado 15 de Noviembre, 2025</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                <span>4:00 PM</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Catedral Metropolitana</span>
              </div>
              <p className="text-sm italic pt-2 max-w-xs mx-auto">
                Calle Principal #123, Centro Histórico.
              </p>
            </div>
            <button className="mt-4 px-6 py-2 border border-wedding-400 text-wedding-600 hover:bg-wedding-600 hover:text-white transition-all rounded-full text-sm uppercase tracking-wider">
              Ver Mapa
            </button>
          </div>

          {/* Reception */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-wedding-100 flex items-center justify-center mb-2">
              <div className="w-12 h-12 rounded-full border border-wedding-400 flex items-center justify-center">
                <Music className="w-6 h-6 text-wedding-600" />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-wedding-800">Recepción</h3>
            <div className="w-12 h-0.5 bg-wedding-300 my-2"></div>
            <div className="space-y-2 text-wedding-600">
              <div className="flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="font-semibold">Sábado 15 de Noviembre, 2025</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                <span>7:00 PM - 2:00 AM</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Hacienda Los Arcángeles</span>
              </div>
              <p className="text-sm italic pt-2 max-w-xs mx-auto">
                Km 12 Carretera Nacional, El Valle.
              </p>
            </div>
             <button className="mt-4 px-6 py-2 border border-wedding-400 text-wedding-600 hover:bg-wedding-600 hover:text-white transition-all rounded-full text-sm uppercase tracking-wider">
              Ver Mapa
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;