
import { StaticImageData } from "next/image";
import Image from "next/image";

interface ImagenProps { 
  nombre: string;
  imagen: string | StaticImageData; // <permites ambos tipos de img.
}


export default function Foto({ nombre, imagen }: ImagenProps) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        textAlign: "center",
        boxShadow: "0 2px 6px rgba(0,0,0,.2)",
      }}
    >
      <Image
        src={imagen}
        alt={nombre}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h3>{nombre}</h3>
    </div>
  );
}
