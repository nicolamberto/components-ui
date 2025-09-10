'use client';

import React from 'react';

export default function SectionSnaping() {
  return (
    <div className="py-[200px]">
      <div className="flex flex-col">
        <section className="sticky top-0 h-screen w-full bg-red-500 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl font-bold mb-4">Sección 1</h1>
            <p className="text-xl max-w-xl mx-auto">
              Bienvenido a la primera sección. Aquí podés poner un hero o un mensaje de introducción.
            </p>
          </div>
        </section>

        <section className="sticky top-0 h-screen w-full bg-blue-500 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl font-bold mb-4">Sección 2</h1>
            <p className="text-xl max-w-xl mx-auto">
              Esta es la segunda sección. Podés mostrar características o un bloque de contenido importante.
            </p>
          </div>
        </section>

        <section className="sticky top-0 h-screen w-full bg-yellow-500 flex items-center justify-center">
          <div className="text-center text-black">
            <h1 className="text-6xl font-bold mb-4">Sección 3</h1>
            <p className="text-xl max-w-xl mx-auto">
              Tercera sección con fondo amarillo. Ideal para resaltar datos o un call-to-action.
            </p>
          </div>
        </section>

        <section className="sticky top-0 h-screen w-full bg-zinc-900 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl font-bold mb-4">Sección 4</h1>
            <p className="text-xl max-w-xl mx-auto">
              Última sección, podés cerrar con un formulario de contacto o un footer.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
