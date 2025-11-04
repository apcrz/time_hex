'use client';

import { useTheme } from './ThemeProvider';
import { AVAILABLE_THEMES } from '@/utils/themes';
import { FaChevronDown, FaPalette, FaBars } from 'react-icons/fa';

export const TopBar = () => {
   const { theme, setTheme } = useTheme();

   return (
      <div className="navbar bg-base-100/80 backdrop-blur-md border-b border-base-300 px-4 sticky top-0 z-50">
         <div className="flex-1">
            {/* Botão menu (mobile) */}
            <label
               htmlFor="sidebar-drawer"
               className="btn btn-ghost lg:hidden"
               aria-label="Abrir menu"
            >
               <FaBars className="text-lg" />
            </label>
         </div>

         <div className="flex-none">
            {/* Seletor de tema */}
            <div className="dropdown dropdown-end">
               <label
                  tabIndex={0}
                  className="btn btn-ghost gap-2 font-medium capitalize"
               >
                  <FaPalette className="text-lg" />
                  {theme}
                  <FaChevronDown className="text-xs opacity-70" />
               </label>
               <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-200 shadow-lg rounded-box w-52 max-h-96 overflow-y-auto mt-2 z-[60]"
               >
                  {AVAILABLE_THEMES.map((t) => (
                     <li key={t}>
                        <button
                           onClick={() => setTheme(t)}
                           className={`capitalize ${theme === t
                                 ? 'bg-primary text-primary-content font-semibold'
                                 : 'hover:bg-base-300'
                              }`}
                        >
                           {t}
                        </button>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </div>
   );
};
