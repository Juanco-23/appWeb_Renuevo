import Image from "next/image";
import ListaEvents from "@/src/components/listaEvents";

export default function Home() {
  return (

    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        <h1 className="text-5xl font-bold text-center sm:text-left mb-8">Bienvenido a Renuevo</h1>
      <p className="text-lg text-center sm:text-left mb-8">
        Explora los eventos recientes y mantente al día con nuestras actividades.
      </p>
      <p className="text-lg text-center sm:text-left mb-8">
        Aquí encontrarás información sobre los eventos más recientes y relevantes.
      </p>

      <h2 className="text-3xl font-semibold text-center sm:text-left mb-4">Eventos Recientes</h2>
      <p className="text-md text-center sm:text-left mb-8">
        A continuación, se muestran los eventos que han ocurrido en las últimas 24 horas.
      </p>
      <ListaEvents />

    </main>
    </div >
    
  );
}
