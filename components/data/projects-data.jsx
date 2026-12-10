// Proyectos mostrados en /proyectos, en este orden.
// Las imágenes son capturas de cada sitio, en public/assets/img/projects/.
// location: ciudad del negocio; las demos no llevan.
// features: funciones del sitio, se muestran como viñetas en la tarjeta (frases cortas, ~30 caracteres máx.).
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
      features: [
        'Una página por servicio',
        'Paquetes de páginas web',
        'Portafolio de proyectos',
        'Cotización en línea',
        'Protección anti-spam',
        'Agenda de llamadas en línea',
        'Contacto por WhatsApp',
        'Optimizado para buscadores',
      ],
      image: ingeniatex,
      url: 'https://www.ingeniatex.com/',
    },
    {
      id: 'cirugia-merida',
      name: 'Cirugía Mérida',
      category: 'Cirujano general',
      location: 'Mérida, Yucatán',
      features: [
        'Una página por padecimiento',
        'Guías para pacientes',
        'Preguntas frecuentes',
        'Formación y experiencia',
        'Citas por WhatsApp',
        'Contacto y ubicación en mapa',
      ],
      image: cirugiaMerida,
      url: 'https://cirugiamerida.com/',
    },
    {
      id: 'pok-taller',
      name: 'POK Taller',
      category: 'Carpintería a la medida',
      location: 'Mérida, Yucatán',
      features: [
        'Galería de proyectos',
        'Cotización en línea',
        'Contacto por WhatsApp',
      ],
      image: pok,
      url: 'https://www.poktaller.com/',
    },
    {
      id: 'rodher',
      name: 'RODHER Ingeniería',
      category: 'Energía solar y bombeo',
      location: 'Mérida, Yucatán',
      features: [
        'Portada con carrusel',
        'Catálogo de servicios',
        'Catálogo de productos',
        'Formulario de cotizaciones',
        'Botón de WhatsApp',
        'Presencia en buscadores',
      ],
      image: rodher,
      url: 'https://www.rodheringenieria.com.mx/',
    },
    {
      // Página de enlaces (link in bio) en formato móvil: se muestra como pantalla vertical.
      id: 'dovera',
      name: 'Dôvera Lab',
      category: 'Laboratorio dental',
      location: 'Mérida, Yucatán',
      features: [
        'Página de enlaces para Instagram',
        'Contacto por WhatsApp',
        'Envío de casos',
        'Lista de precios',
        'Ubicación',
      ],
      images: [dovera],
      url: 'https://dovera-lab-links.vercel.app/',
    },
    {
      id: 'salon-terraza',
      name: 'Salón Terraza',
      category: 'Salón de eventos',
      location: 'Los Reyes La Paz, Estado de México',
      features: [
        'Video en la portada',
        'Presentación del salón',
        'Servicios',
        'Paquetes con pagos a plazos',
        'Reservación por WhatsApp',
      ],
      image: salonTerraza,
      url: 'https://salonterraza.com.mx/',
    },
    {
      id: 'boka',
      name: 'BOKA',
      category: 'Clínica dental',
      location: 'Chilpancingo, Guerrero',
      features: [
        'Presentación de tratamientos',
        'Instalaciones',
        'Contacto directo con pacientes',
      ],
      image: boka,
      url: 'https://boka.mx/',
    },
    {
      id: 'servicios-demo',
      name: 'Demo - Página de Servicios',
      category: 'Demo · Herrería y aluminio',
      features: [
        'Catálogo de servicios',
        'Solicitud de presupuesto',
        'Contacto por WhatsApp',
      ],
      image: serviciosDemo,
      url: 'https://services-demo-sable.vercel.app/',
    },
    {
      id: 'doctor-demo',
      name: 'Demo - Página para doctores',
      category: 'Demo · Consultorio de cardiología',
      features: [
        'Servicios',
        'Testimonios',
        'Preguntas frecuentes',
        'Agenda de citas por WhatsApp',
      ],
      image: doctorDemo,
      url: 'https://doctor-demo-wheat.vercel.app/',
    },
    {
      // App móvil: en lugar de una captura horizontal muestra varias pantallas
      // (images). Sin url, la tarjeta no es un enlace.
      id: 'delivery-demo',
      name: 'Demo - App de delivery para restaurantes',
      category: 'Demo · App de delivery',
      features: [
        'Menú con ofertas del día',
        'Platillos recomendados',
        'Carrito de compra',
        'Inicio de sesión de clientes',
      ],
      images: [deliveryHome, deliveryCart, deliverySignIn],
    },
  ];

  export default projectsData;
