
import { ArrowRight, Search } from "lucide-react";
import heroImg from "../../assets/images/Vitrínea.jpeg";

function Hero() {
  return (
    <section className="bg-areia px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2">

        {/* Conteúdo */}
        <div className="max-w-2xl">
          <span className="mb-4 block text-sm font-semibold uppercase tracking-widest text-vinho">
            Descubra. Compare. Escolha.
          </span>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-grafite sm:text-5xl lg:text-display">
            Boas escolhas começam aqui.
          </h1>

          <p className="mb-8 max-w-lg text-base leading-relaxed text-grafite/80 sm:text-lg">
            Encontre produtos, compare ofertas e descubra
            oportunidades que combinam com você e com seu bolso.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/produtos"
              className="inline-flex items-center gap-2 rounded-lg bg-vinho px-6 py-3 font-semibold text-white transition hover:bg-[#63313B]"
            >
              Explorar produtos
              <ArrowRight size={18} />
            </a>

            <a
              href="/produtos"
              className="inline-flex items-center gap-2 rounded-lg border border-vinho px-6 py-3 font-semibold text-vinho transition hover:bg-vinho/10"
            >
              <Search size={18} />
              Encontrar ofertas
            </a>
          </div>
        </div>

        {/* Imagem principal */}
        <div className="overflow-hidden rounded-2xl">
          <img
            src={heroImg}
            alt="Seleção de produtos da Vitrínea"
            className="h-64 w-full object-cover sm:h-80 lg:h-[420px]"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
