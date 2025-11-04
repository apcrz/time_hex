'use client';

import React from 'react';

interface CardProps {
   title: string;
   tone: 'secondary' | 'error';
   full?: boolean;
   children: React.ReactNode;
}
export default function Card({ title, tone, full, children }: CardProps) {
   return (
      <div
         className={`card bg-base-800 border border-base-300/50 shadow-md hover:shadow-lg transition-all duration-300 ${full ? 'sm:col-span-2' : ''
            }`}
      >
         <div className="card-body">
            <h2
               className={`card-title ${tone === 'error' ? 'text-error' : 'text-primary'
                  }`}
            >
               {title}
            </h2>
            {children}
         </div>
      </div>
   );
}
