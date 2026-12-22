// Página inicial da aplicação, aqui vão ser exibidas minhas principais fotografias

import HomeCover from "@/components/HomeCover/home-cover";
import PhotoGrid from "@/components/PhotoGrid/photo-grid";

export default function Home() {
  return (    
    <section className="container">      
      <HomeCover />
      <PhotoGrid collection={'home'} variant={"colunas"} />
    </section>    
  );
}
