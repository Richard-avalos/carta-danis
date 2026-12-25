
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Letter(  toggleMusic,
  isPlaying) {
  
  return (
    <main className="letter-screen">

      <motion.article
        className="letter-paper"
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >

        {/* Decoración superior */}
        <div className="letter-decoration">
          <Sparkles size={16} />
          <span>UNA CARTA PARA TI</span>
          <Sparkles size={16} />
        </div>

        {/* Fecha */}
        <div className="letter-date">
          24 de diciembre de 2026
        </div>

        {/* Encabezado */}
        <h2 className="letter-greeting">
          Querida <span>Danis,</span>
        </h2>

        {/* Contenido */}
<div className="letter-body">
  <p>
    La verdad es que siento que este año viví muchísimas cosas contigo.
    Pasamos bastante tiempo juntos y es algo que disfruto muchísimo.
    A veces me pongo a pensar en todas las veces que hemos salido y, la verdad se me hacen pocas.
    Pero me encantó cada una de ellas.
  </p>

  <p>
    No es ningún secreto que eres una de las personas más especiales
    para mí. Siempre eres la primera persona en la que pienso cuando
    quiero hacer algún plan, porque sé que puedo contar contigo y que
    casi siempre me dirás que sí. Me encanta tu compañía, tu amistad,
    la confianza que tenemos y, sobre todo, todos esos momentos que
    hemos compartido y que guardo con muchísimo cariño.
  </p>

  <p>
    Te quiero muchísimo, Danis. De corazón, espero que el próximo año
    podamos vivir muchas más cosas juntos, conocer lugares, hacer
    planes y seguir creando recuerdos juntos. Quiero desearte una
    muy feliz Navidad; espero que la pases bonito, que disfrutes
    mucho y que nunca te falten motivos para sonreír.
    Gracias por ser parte de tantos momentos especiales de mi año.
    Te quiero mucho.
  </p>
</div>

        {/* Despedida */}
        <div className="letter-closing">
          <p>Con mucho cariño,</p>
          <span>Richard Avalos</span>
        </div>

        {/* Decoración inferior */}
        <div className="letter-footer">
          <span>♡</span>
          <span>Feliz Navidad</span>
          <span>♡</span>
        </div>

      </motion.article>

    </main>
  );

  
}
