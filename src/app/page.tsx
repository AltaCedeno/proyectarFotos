import Image from "next/image";

import Foto from "./components/Foto";
import img1 from "../assets/img1.jpg";

//import img1 from "../assets/img1.jpg";
//mport img2 from "../assets/img2.jpg";
//import img3 from "../assets/img3.jpg";
//import img4 from "../assets/img4.jpg";
//import img5 from "../assets/img5.jpg";
//import img6 from "../assets/img6.jpg";
//import img7 from "../assets/img7.jpg";
//import img8 from "../assets/img8.jpg";


export default function Page() {
  const fotos = [
    { nombre: "¿Quién soy?", imagen: img1 },
  //  { nombre: "¿De dónde venimos?", imagen: img2 },
  // { nombre: "¿Hacia dónde vamos?", imagen: img3 },
   // { nombre: "¿Existe el destino?", imagen: img4 },
  //  { nombre: "¿Qué es la felicidad?", imagen: img5 },
   // { nombre: "¿Qué es el amor?", imagen: img6 },
   // { nombre: "¿Qué hay después de la muerte?", imagen: img7 },
  //  { nombre: "¿Cuál es el sentido de la vida?", imagen: img8 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Los Grandes Interrogantes de la Vida</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {fotos.map((foto) => (
          <Foto
            key={foto.nombre}
            nombre={foto.nombre}
            imagen={foto.imagen.src}
          />
        ))}
      </div>
    </div>
  );
}

 

