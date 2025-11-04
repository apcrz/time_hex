import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFound() {
   return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
         <FaExclamationTriangle className="text-6xl text-warning" />

         <div>
            <h1 className="text-4xl font-bold mb-2">Página não encontrada</h1>
            <p className="text-base-content/70 max-w-md">
               O caminho que você tentou acessar não existe ou foi movido.
            </p>
         </div>

         <Link href="/" className="btn btn-primary">
            Voltar ao início
         </Link>
      </div>
   );
}
