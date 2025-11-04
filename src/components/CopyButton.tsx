'use client';

import { useState } from 'react';
import { FaRegCopy, FaCheck } from 'react-icons/fa';

interface CopyButtonProps {
   value: string;
}

export default function CopyButton({ value }: CopyButtonProps) {
   const [copied, setCopied] = useState(false);

   const handleCopy = async () => {
      try {
         await navigator.clipboard.writeText(value);
         setCopied(true);
         setTimeout(() => setCopied(false), 1200);
      } catch (err) {
         console.error('Erro ao copiar:', err);
      }
   };

   return (
      <button
         onClick={handleCopy}
         className="btn btn-ghost btn-xs text-base-content/70 hover:text-base-content transition-colors"
         title="Copiar valor"
      >
         {copied ? (
            <FaCheck className="text-success transition-transform scale-110" />
         ) : (
            <FaRegCopy />
         )}
      </button>
   );
}
