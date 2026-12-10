// Proyectos mostrados en /proyectos, en este orden.
// Las imágenes son capturas de cada sitio, en public/assets/img/projects/.
// location: ciudad del negocio; las demos no llevan.
// features: viñetas de la tarjeta, frases cortas y estandarizadas, en este orden:
//   1. tipo: 'Sitio multipágina' | 'Landing page' | 'Página de enlaces (link in bio)' | 'App móvil'
//   2. 'Optimización SEO para buscadores' (todos los sitios web)
//   3. WhatsApp: 'Cotizaciones por WhatsApp' | 'Agenda de citas por WhatsApp' | 'Contacto por WhatsApp'
//   4. formulario: 'Formulario de cotización' | 'Formulario de citas' | 'Formulario de contacto'
//   5. extras reales del sitio: 'Galería de proyectos', 'Catálogo de productos', 'Video en portada',
//      'Carrusel en portada', 'Testimonios', 'Preguntas frecuentes', 'Ubicación en mapa'…
//   No describir para qué es cada página (nada de 'Página por padecimiento' o 'Paquetes de páginas web').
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
        'Sitio multipágina',
        'Optimización SEO para buscadores',
        'Cotizaciones por WhatsApp',
        'Formulario de cotización',
        'Agenda de llamadas en línea',
        'Galería de proyectos',
        'Preguntas frecuentes',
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
        'Sitio multipágina',
        'Optimización SEO para buscadores',
        'Agenda de citas por WhatsApp',
        'Preguntas frecuentes',
        'Ubicación en mapa',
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
        'Landing page',
        'Optimización SEO para buscadores',
        'Cotizaciones por WhatsApp',
        'Formulario de cotización',
        'Galería de proyectos',
        'Testimonios',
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
        'Sitio multipágina',
        'Optimización SEO para buscadores',
        'Cotizaciones por WhatsApp',
        'Formulario de cotización',
        'Catálogo de productos',
        'Carrusel en portada',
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
        'Página de enlaces (link in bio)',
        'Optimización SEO para buscadores',
        'Contacto por WhatsApp',
        'Lista de precios en PDF',
        'Ubicación en mapa',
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
        'Landing page',
        'Optimización SEO para buscadores',
        'Cotizaciones por WhatsApp',
        'Consulta de fechas disponibles',
        'Formulario de contacto',
        'Video en portada',
        'Ubicación en mapa',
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
        'Sitio multipágina',
        'Optimización SEO para buscadores',
        'Agenda de citas por WhatsApp',
        'Video en portada',
        'Testimonios',
        'Preguntas frecuentes',
        'Ubicación en mapa',
      ],
      image: boka,
      url: 'https://boka.mx/',
    },
    {
      id: 'servicios-demo',
      name: 'Demo - Página de Servicios',
      category: 'Demo · Herrería y aluminio',
      features: [
        'Landing page',
        'Optimización SEO para buscadores',
        'Cotizaciones por WhatsApp',
        'Formulario de cotización',
        'Galería de proyectos',
        'Testimonios',
      ],
      image: serviciosDemo,
      url: 'https://services-demo-sable.vercel.app/',
    },
    {
      id: 'doctor-demo',
      name: 'Demo - Página para doctores',
      category: 'Demo · Consultorio de cardiología',
      features: [
        'Landing page',
        'Optimización SEO para buscadores',
        'Agenda de citas por WhatsApp',
        'Formulario de citas',
        'Testimonios',
        'Preguntas frecuentes',
        'Ubicación en mapa',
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
        'App móvil',
        'Menú con ofertas del día',
        'Carrito de compra',
        'Inicio de sesión de clientes',
      ],
      images: [deliveryHome, deliveryCart, deliverySignIn],
    },
  ];

  export default projectsData;
