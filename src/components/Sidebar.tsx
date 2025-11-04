'use client';

import Link from 'next/link';
import {
   FaExchangeAlt,
   FaClock,
   FaGlobe,
   FaCode,
   FaTerminal,
   FaCogs,
   FaTools,
} from 'react-icons/fa';

export const Sidebar = () => {
   return (
      <aside className="w-64 bg-base-200 border-r border-base-300 flex flex-col h-full">

         <Link
            href="/"
            className="btn btn-ghost normal-case text-3xl font-bold tracking-wide mb-2"
         >
            TimeHEX
         </Link>

         <div className="flex-1 overflow-y-auto px-2 pb-2">
            <ul className="menu space-y-1">
               <li><Link href="/converter"><FaExchangeAlt />Conversor bidirecional</Link></li>
               <li><Link href="/timestamp"><FaClock />Timestamp atual</Link></li>
               <li><Link href="/timezones"><FaGlobe />Fusos horários</Link></li>
               <li><Link href="/formats"><FaCode />Formatos de data</Link></li>
               <li><Link href="/hex"><FaTerminal />Timestamp ↔ HEX</Link></li>
               <li><Link href="/diff"><FaCogs />Calculadora de diferença</Link></li>
               <li><Link href="/addsub"><FaTools />Adicionar/Subtrair tempo</Link></li>
               <li><Link href="/formats-adv"><FaCode />Outros formatos</Link></li>
               <li><Link href="/widget"><FaTools />Widget embutível</Link></li>
               <li><Link href="/dev"><FaCogs />Modo desenvolvedor</Link></li>
            </ul>
         </div>

         <footer className="p-3 text-center text-xs opacity-60 border-t border-base-300">
            v0.1 • Next + DaisyUI
         </footer>
      </aside>
   );
};
