// Página inicial da aplicação, aqui vão ser exibidas minhas principais fotografias

import HomeCover from "@/components/HomeCover/home-cover";
import PhotoGrid from "@/components/PhotoGrid/photo-grid";
import { Suspense } from 'react'

export default function Home() {
  return (    
    <section className="container">      
      <HomeCover />

      {/* O Suspense exibe o fallback enquanto o PhotoGrid aguarda a resolução dos dados assíncronos. */}
      <Suspense fallback={<p>Carregando as fotos...</p>}>
        <PhotoGrid tag={'home'} />      
      </Suspense>
      
    </section>    
  );
}
