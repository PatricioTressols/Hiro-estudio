import React from "react";
import BlogPost from "./BlogPost/BlogPost";
import "./Blog.css";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Museo del Mañana: un puente entre ciencia, arquitectura y futuro",
      date: "Publicado el 17 de Noviembre, 2024",
      images: [
        "/assets/blog/museo-del-manana/exterior.jpg",
        "/assets/blog/museo-del-manana/interior.jpg",
        "/assets/blog/museo-del-manana/detalle.jpg",
      ],
      content: `Ubicado en la renovada zona portuaria de Río de Janeiro, el Museo del Mañana (Museu do Amanhã) se alza como un ícono de la arquitectura neo futurista y una invitación a reflexionar sobre nuestro porvenir colectivo. Diseñado por Santiago Calatrava, el edificio se despliega sobre el Muelle Mauá como una estructura ligera, casi suspendida sobre el mar, evocando la silueta de un barco, un ave o incluso una planta que se abre al sol.

Inaugurado en 2015, en el marco de la transformación urbana impulsada por las Olimpiadas de Río, el museo es más que un contenedor de exposiciones: es un espacio de ideas. Aquí, el visitante recorre cinco grandes zonas —Cosmos, Tierra, Antropoceno, Mañana y Ahora— a través de instalaciones inmersivas que combinan ciencia, arte y tecnología. Cada sala invita a repensar nuestra relación con el planeta y las formas de construir un futuro más sostenible.

El edificio mismo es una declaración de principios. Sus "espinas solares" y sistemas de refrigeración que utilizan el agua de la Bahía de Guanabara reducen significativamente el consumo energético, mientras que la geometría móvil de su cubierta responde a las condiciones ambientales cambiantes. En conjunto, estas decisiones hacen del museo un ejemplo vivo de innovación aplicada al diseño arquitectónico.

Más allá de su espectacularidad formal, el Museo del Mañana propone una mirada profundamente humana: el mañana no está dado, sino que es una construcción compartida. Como visitantes, salimos no solo con imágenes impactantes de su arquitectura, sino con preguntas que atraviesan nuestro presente y se proyectan hacia los próximos cincuenta años.

En sus primeros meses superó el millón de visitas y fue galardonado como el Mejor Nuevo Museo de Centro y Sudamérica, consolidándose como un referente cultural y arquitectónico de la región. Un espacio donde el diseño, la ciencia y la sociedad dialogan en armonía, abriendo un horizonte que aún está por escribirse.`,
    },
    {
      id: 2,
      title:
        "Villa Victoria: arquitectura, memoria y cultura viva en Mar del Plata",
      date: "Publicado el 18 de Noviembre, 2024",
      images: [
        "/assets/blog/villa-victoria/derecha.jpg",
        "/assets/blog/villa-victoria/izquierda.jpg",
        "/assets/blog/villa-victoria/hall.jpg",
        "/assets/blog/villa-victoria/puerta1.jpg",
        "/assets/blog/villa-victoria/puerta2.jpg",
      ],
      content: `En el corazón del Barrio Los Troncos, una de las zonas más elegantes y tradicionales de Mar del Plata, se alza Villa Victoria, una casona que condensa en su estructura la historia de una familia, el espíritu cosmopolita de una época y la vocación cultural de una de las intelectuales más destacadas del país.

Su silueta, reconocible entre las copas de los árboles y el murmullo del mar cercano, combina la calidez de la madera con la sobriedad del hierro. Más de un siglo después de su construcción, la villa continúa despertando admiración: no solo por su belleza arquitectónica, sino por su capacidad de seguir siendo escenario de encuentro, diálogo y creación.

Una residencia nacida del afecto y la modernidad

La historia de Villa Victoria comienza en 1912, cuando Manuel Ocampo decide construir una residencia de veraneo como obsequio para su esposa, Francisca Ocampo de Ocampo, en lo que entonces era la Loma del Tiro de la Paloma —hoy, el distinguido Barrio Los Troncos—.

La familia, perteneciente a la alta burguesía porteña, encontró en Mar del Plata un destino ideal para el descanso estival, en una ciudad que por entonces comenzaba a consolidarse como enclave de veraneo de las élites argentinas.

La construcción fue un gesto de modernidad y sofisticación. Lejos de las soluciones constructivas tradicionales, la residencia fue encargada en Inglaterra a la firma Boulton & Paul Ltd., especializada en casas prefabricadas. Cada una de sus piezas —paneles de madera, columnas, herrajes y estructuras metálicas— viajó en barco hasta el puerto de Mar del Plata, donde fue ensamblada siguiendo las instrucciones de catálogo.

El resultado: una vivienda liviana, práctica y elegante, que conjugaba la tradición artesanal inglesa con un espíritu innovador poco frecuente en la arquitectura argentina de comienzos del siglo XX.

Arquitectura prefabricada y detalle artesanal

Villa Victoria está íntegramente construida en madera y hierro, organizada en dos niveles y envuelta por una galería que refuerza su carácter veraniego. Su fachada, de machimbre inglés pintado en tonos suaves, contrasta con la textura del entorno vegetal.

En su interior, los muros revestidos en arpillera y empapelados con diseños florales evocan la delicadeza doméstica de las residencias europeas. Las aberturas con herrajes de bronce, las celosías externas —inusuales en la arquitectura marplatense— y el cuidado mobiliario original hablan de una época en la que el confort y la estética eran parte inseparable de la vida cotidiana.

El conjunto se completa con construcciones anexas que amplifican su valor arquitectónico:

La casa de los caseros, de estilo francés, con proporciones equilibradas y ornamentación sobria.

La cochera y la casa de servicios, de influencia italianizante, con arcos rebajados y detalles de mampostería.

Este diálogo entre lenguajes europeos refuerza el carácter cosmopolita del conjunto, al tiempo que evidencia la mirada abierta al mundo de la familia Ocampo.

El refugio intelectual de Victoria Ocampo

En la década del 20, la casa pasa a manos de Victoria Ocampo, sobrina nieta de los primeros propietarios. Escritora, editora y figura clave de la cultura argentina, Victoria transformó la residencia en algo más que una casa de descanso: la convirtió en un refugio para el pensamiento y la conversación.

Por sus salones y galerías pasaron figuras como Jorge Luis Borges, Adolfo Bioy Casares, Gabriela Mistral, Waldo Frank y Roger Caillois, entre otros. Las tertulias en Villa Victoria eran espacios donde se mezclaban la literatura, la política y la filosofía, bajo la atmósfera serena de los jardines marplatenses.

El espíritu de hospitalidad y diálogo que Ocampo imprimió a la villa sigue siendo, hasta hoy, una parte esencial de su identidad. En su célebre frase "tengo casi todo lo que se puede tener; una cosa me molesta: la inteligencia", se percibe la lucidez con la que observaba su tiempo, y el modo en que su vida y sus espacios se entrelazan con la reflexión intelectual.

De patrimonio privado a bien cultural

En 1973, fiel a su compromiso con la cultura, Victoria Ocampo donó la villa a la UNESCO, con la intención de que se convirtiera en un espacio dedicado al fomento del arte y el diálogo entre culturas.

Tras su fallecimiento en 1979, la organización internacional decidió vender la propiedad, y en 1981 fue adquirida por la Municipalidad de General Pueyrredón, que desde entonces la gestiona como Centro Cultural Villa Victoria.

Hoy, el edificio y sus jardines se encuentran en excelente estado de conservación. Sus ambientes conservan parte del mobiliario original y una selección de objetos personales de la escritora, que permiten recorrer la historia desde una dimensión íntima y cercana.

Un recorrido arquitectónico y sensorial

Caminar por Villa Victoria es, al mismo tiempo, una experiencia estética y emocional.

La luz se filtra entre las persianas de madera y dibuja sombras sobre los pisos encerados. En los dormitorios aún se percibe la escala doméstica de una vivienda familiar, mientras que en el salón principal el espacio se abre a los encuentros, las charlas y la contemplación.

Los jardines, cuidados con criterio paisajístico, completan la escena: amplios, verdes y silenciosos, funcionan como un umbral entre la ciudad y la calma del tiempo detenido.

Es en esos espacios exteriores donde se comprende con claridad el vínculo entre arquitectura y naturaleza que caracteriza a la villa, un equilibrio que invita a detenerse y observar.

Un ícono para la ciudad

Villa Victoria es mucho más que una casa antigua. Es un testimonio de la evolución urbana y cultural de Mar del Plata, una pieza clave para entender la arquitectura residencial de principios del siglo XX y una muestra temprana de tecnología constructiva prefabricada.

Su preservación es también un recordatorio del valor del patrimonio como vehículo de memoria colectiva: cada viga, cada empapelado y cada detalle ornamental cuentan una historia sobre cómo vivíamos, pensábamos y soñábamos como sociedad.

Convertida hoy en centro cultural, la villa ofrece muestras, talleres, charlas y conciertos a lo largo del año, manteniendo viva la vocación de encuentro que la definió desde sus orígenes.

Allí donde antes se reunían escritores y filósofos, hoy lo hacen artistas, vecinos y visitantes, confirmando que el legado de Victoria Ocampo no pertenece solo al pasado, sino al presente de quienes siguen encontrando inspiración en sus espacios.

Conclusión

Villa Victoria es un ejemplo singular de cómo la arquitectura puede trascender su función habitacional para convertirse en símbolo cultural.

Prefabricada en Inglaterra, ensamblada en Mar del Plata y habitada por una de las mentes más brillantes de la Argentina, su historia reúne técnica, estética y pensamiento.

Recorrerla es, en definitiva, recorrer una parte del alma intelectual del país: un lugar donde el tiempo parece haberse detenido para recordarnos que la belleza también puede ser una forma de memoria.`,
    },
  ];

  return (
    <section className="blog" id="blog">
      <div className="container">
        <h1 className="blog-title">Blog</h1>
        <div className="blog-posts">
          {blogPosts.map((post) => (
            <BlogPost
              key={post.id}
              title={post.title}
              images={post.images}
              content={post.content}
              date={post.date}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
