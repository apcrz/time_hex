'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import CopyButton from '@/components/CopyButton';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';

export default function ConverterPage() {
   const [date, setDate] = useState<string>(() => {
      const now = new Date();
      return now.toISOString().slice(0, 16);
   });

   const timestamp = Math.floor(new Date(date).getTime() / 1000);

   const handleTimestampChange = (value: string) => {
      const ts = parseInt(value);
      if (!isNaN(ts)) {
         const iso = new Date(ts * 1000).toISOString().slice(0, 16);
         setDate(iso);
      }
   };

   return (
      <main className="min-h-screen bg-gradient-to-b from-base-200 to-base-100 flex flex-col items-center">
         <div className="w-full max-w-5xl px-4 sm:px-6 py-10 sm:py-12 space-y-10">

            <header className="text-center mb-6">
               <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  🔄 Conversor Bidirecional
               </h1>
               <p className="text-sm sm:text-base text-base-content/70">
                  Converta rapidamente entre data/hora e Unix timestamp.
               </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
               <Card title="📅 Data e hora" tone="secondary" full>
                  <div className="flex flex-col items-center justify-center space-y-6 py-4">
                     <input
                        type="datetime-local"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="input input-bordered w-full max-w-sm text-center text-lg font-mono"
                     />

                     <div className="bg-base-200 rounded-lg px-5 py-3 text-center shadow-sm">
                        <p className="text-sm opacity-70 mb-1">Leitura humana</p>
                        <p className="font-semibold text-lg">
                           {new Date(date).toLocaleString(undefined, {
                              dateStyle: 'full',
                              timeStyle: 'medium',
                           })}
                        </p>
                     </div>
                  </div>
               </Card>

               <Card title="⏱️ Unix Timestamp" tone="secondary" full>
                  <div className="flex flex-col items-center justify-center space-y-6 py-4">
                     <div className="flex items-center space-x-2">
                        <input
                           type="number"
                           value={timestamp}
                           onChange={(e) => handleTimestampChange(e.target.value)}
                           className="input input-bordered w-full max-w-sm text-center font-mono text-lg"
                        />
                        <CopyButton value={String(timestamp)} />
                     </div>

                     <div className="opacity-70 text-sm text-center">
                        Segundos desde <strong>1 jan 1970, 00:00:00 UTC</strong>
                     </div>
                  </div>
               </Card>
            </div>

            <div className="flex justify-center text-3xl text-primary opacity-60">
               <FaArrowRightArrowLeft />
            </div>
         </div>
      </main>
   );
}
