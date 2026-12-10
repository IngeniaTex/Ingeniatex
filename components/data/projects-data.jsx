// Proyectos mostrados en /proyectos, en este orden.
// Las imágenes son capturas de cada sitio, en public/assets/img/projects/.
// location: ciudad del negocio; las demos no llevan.
import ingeniatex from "../../public/assets/img/projects/ingeniatex.png";
import cirugiaMerida from "../../public/assets/img/projects/cirugia-merida.png";
import boka from "../../public/assets/img/projects/boka.png";
import rodher from "../../public/assets/img/projects/rodher.png";
import pok from "../../public/assets/img/projects/pok.png";
import dovera from "../../public/assets/img/projects/dovera.png";
import salonTerraza from "../../public/assets/img/projects/salon-terraza.png";
import serviciosDemo from "../../public/assets/img/projects/servicios-demo.png";
import doctorDemo from "../../public/assets/img/projects/doctor-demo.png";
import deliverySignIn from "../../public/assets/img/projects/delivery-1.png";
import deliveryHome from "../../public/assets/img/projects/delivery-2.png";
import deliveryCart from "../../public/assets/img/projects/delivery-3.png";

const projectsData = [
    {
      id: 'ingeniatex',
      name: 'Ingeniatex',
      category: 'Nuestro propio sitio',
      location: 'Mérida, Yucatán',
      description: 'Nuestra página: servicios, paquetes de páginas web y solicitud de cotización en línea.',
      image: ingeniatex,
      url: 'https://www.ingeniatex.com/',
    },
    {
      id: 'cirugia-merida',
      name: 'Cirugía Mérida',
      category: 'Cirujano general',
      location: 'Mérida, Yucatán',
      description: 'Sitio para un cirujano general: información médica de cada padecimiento (vesícula, hernias, reflujo, colitis y más) y de la cirugía laparoscópica, guías para pacientes con dietas, ingreso a cirugía y cuidados postoperatorios, preguntas frecuentes, contacto con ubicación del consultorio y citas por WhatsApp.',
      image: cirugiaMerida,
      url: 'https://cirugiamerida.com/',
    },
    {
      id: 'pok-taller',
      name: 'POK Taller',
      category: 'Carpintería a la medida',
      location: 'Mérida, Yucatán',
      description: 'Sitio con galería de proyectos, cotización en línea y contacto por WhatsApp para un taller de clósets y cocinas.',
      image: pok,
      url: 'https://www.poktaller.com/',
    },
    {
      id: 'rodher',
      name: 'RODHER Ingeniería',
      category: 'Energía solar y bombeo',
      location: 'Mérida, Yucatán',
      description: 'Sitio con catálogo de servicios y productos, formulario de cotizaciones y presencia para búsquedas del sector industrial.',
      image: rodher,
      url: 'https://www.rodheringenieria.com.mx/',
    },
    {
      // Página de enlaces (link in bio) en formato móvil: se muestra como pantalla vertical.
      id: 'dovera',
      name: 'Dôvera Lab',
      category: 'Laboratorio dental',
      location: 'Mérida, Yucatán',
      description: 'Página de enlaces para Instagram: WhatsApp, envío de casos, lista de precios y ubicación.',
      images: [dovera],
      url: 'https://dovera-lab-links.vercel.app/',
    },
    {
      id: 'salon-terraza',
      name: 'Salón Terraza',
      category: 'Salón de eventos',
      location: 'Los Reyes La Paz, Estado de México',
      description: 'Sitio para un salón de eventos: presentación del salón, servicios, paquetes con pagos a plazos y reservación por WhatsApp.',
      image: salonTerraza,
      url: 'https://salonterraza.com.mx/',
    },
    {
      id: 'boka',
      name: 'BOKA',
      category: 'Clínica dental',
      location: 'Chilpancingo, Guerrero',
      description: 'Sitio corporativo para una clínica dental: presentación de tratamientos, instalaciones y contacto directo con pacientes.',
      image: boka,
      url: 'https://boka.mx/',
    },
    {
      id: 'servicios-demo',
      name: 'Demo - Página de Servicios',
      category: 'Demo · Negocio de servicios',
      description: 'Ejemplo para un taller de herrería y aluminio: catálogo de servicios, solicitud de presupuesto y contacto por WhatsApp.',
      image: serviciosDemo,
      url: 'https://services-demo-sable.vercel.app/',
    },
    {
      id: 'doctor-demo',
      name: 'Demo - Página para doctores',
      category: 'Demo · Consultorio médico',
      description: 'Ejemplo para una cardióloga: servicios, testimonios, preguntas frecuentes y agenda de citas por WhatsApp.',
      image: doctorDemo,
      url: 'https://doctor-demo-wheat.vercel.app/',
    },
    {
      // App móvil: en lugar de una captura horizontal muestra varias pantallas
      // (images). Sin url, la tarjeta no es un enlace.
      id: 'delivery-demo',
      name: 'Demo - App de delivery para restaurantes',
      category: 'Demo · Aplicación móvil',
      description: 'Ejemplo de app para pedidos a domicilio: menú con ofertas del día, platillos recomendados, carrito de compra e inicio de sesión de clientes.',
      images: [deliveryHome, deliveryCart, deliverySignIn],
    },
  ];

  export default projectsData;
