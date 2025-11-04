'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card'

export default function Home() {
  const [timestamp, setTimestamp] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-base-200 to-base-100 flex flex-col items-center">
      <div className="w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-10">

        <header className="text-center py-6 sm:py-10">
          <div className="bg-primary text-primary-content px-6 sm:px-8 py-5 sm:py-6 rounded-xl shadow-lg inline-block">
            <p className="text-xs sm:text-sm opacity-80 mb-1">Timestamp atual</p>
            <p className="font-mono text-4xl sm:text-6xl tracking-tight">{timestamp}</p>
          </div>
          <p className="text-xs sm:text-sm text-base-content/70 mt-3">
            (Segundos desde 1 jan 1970, 00:00:00 UTC)
          </p>
        </header>

        <section className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3">
            🕰️ A História do Unix Timestamp
          </h1>
          <p className="text-base-content/70 max-w-2xl mx-auto text-sm sm:text-base">
            O tempo em formato de número — simples, confiável e usado por praticamente
            todos os sistemas modernos.
          </p>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          <Card title="📜 Origem" tone="secondary">
            <p>
              O <strong>Unix timestamp</strong>, também conhecido como <strong>POSIX time</strong> ou
              <strong> Epoch time</strong>, representa o número de segundos passados desde
              <strong> 1º de janeiro de 1970, às 00:00:00 UTC</strong>.
            </p>
            <p>
              Ele surgiu nos anos 70, nos <strong>Bell Labs</strong>, durante o desenvolvimento
              do <strong>Unix</strong> por <strong>Ken Thompson</strong> e <strong>Dennis Ritchie</strong>.
            </p>
            <p>
              A proposta era simples e prática: medir o tempo como uma contagem linear de
              segundos, sem depender de calendários, fusos ou ajustes manuais.
            </p>
          </Card>

          <Card title="⚙️ Funcionamento" tone="secondary">
            <p>
              O timestamp é apenas um contador crescente. A cada segundo, soma-se 1 ao total.
              Nenhum cálculo de meses, anos ou bissextos é feito aqui — tudo isso é interpretado
              depois, na conversão para data legível.
            </p>
            <div className="mockup-code mt-4 text-xs sm:text-sm">
              <pre data-prefix=">">
                <code>date +%s → 1735948800</code>
              </pre>
            </div>
            <p className="text-xs text-base-content/70 mt-2">
              ↑ Exemplo no terminal Linux mostrando o número de segundos desde 1970.
            </p>
          </Card>

          <Card title="💡 Anos bissextos" tone="secondary">
            <p>
              O contador não sabe que fevereiro teve 29 dias. Ele simplesmente continua
              somando segundos. Quando chega um ano bissexto, a contagem ganha mais
              <strong> 86.400 segundos</strong> — e quem interpreta isso como
              <code> 29/02 </code> é a biblioteca de data, não o contador.
            </p>
          </Card>

          <Card title="⏱️ Segundos bissextos" tone="secondary">
            <p>
              Para alinhar o tempo atômico com a rotação da Terra, às vezes adiciona-se um
              <strong> segundo bissexto</strong>. O Unix time simplesmente ignora isso — o contador
              segue subindo linearmente, sem pausas nem retrocessos.
            </p>
            <p>
              Essa escolha mantém o sistema simples e previsível, com diferença de no máximo
              um segundo em relação ao tempo atômico real.
            </p>
          </Card>

          <Card title="💥 O Bug de 2038" tone="error" full>
            <p>
              Nos sistemas Unix antigos, o tempo é armazenado como um <strong>inteiro de 32 bits
                com sinal</strong>. Isso limita o contador a até <strong>2.147.483.647</strong> segundos
              após 1970.
            </p>
            <p>
              Em <strong>19 de janeiro de 2038, às 03:14:07 UTC</strong>, esse valor irá
              <strong> transbordar</strong>, voltando para números negativos e sendo interpretado
              como <em>dezembro de 1901</em>.
            </p>
            <div className="mockup-code mt-4 text-xs sm:text-sm">
              <pre data-prefix=">"><code>2_147_483_647 → Tue, 19 Jan 2038 03:14:07 UTC</code></pre>
              <pre data-prefix=">"><code>2_147_483_648 → -2_147_483_648 → Fri, 13 Dec 1901</code></pre>
            </div>
            <p>
              Esse é o <strong>Bug de 2038</strong> — o equivalente temporal do "bug do milênio",
              mas específico de sistemas Unix de 32 bits.
            </p>
            <p>
              Hoje, com <strong>64 bits</strong>, o limite vai além de <strong>292 bilhões de anos</strong>.
            </p>
          </Card>

          <Card title="🧠 Resumo" tone="secondary" full>
            <p>
              Criado nos anos 70, o Unix timestamp permanece como uma das soluções mais
              diretas e duradouras da computação moderna.
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-3 text-sm sm:text-base">
              <li>Contagem linear desde 1 jan 1970 (UTC)</li>
              <li>Anos bissextos tratados na conversão</li>
              <li>Segundos bissextos ignorados</li>
              <li>Limite de 32 bits: bug de 2038</li>
              <li>Com 64 bits, o tempo Unix é praticamente “infinito”</li>
            </ul>
          </Card>
        </div>

        <footer className="text-center text-xs sm:text-sm opacity-70 mt-8">
          <p>“O tempo é relativo, mas o Unix timestamp é inteiro.” 🧮</p>
        </footer>
      </div>
    </main>
  );
}
