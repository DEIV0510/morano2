// Datos generales del sitio y textos de la portada (moranogruppo.com).
export const SITE = {
  url: 'https://moranogruppo.com',
  nombre: 'Morano Gruppo',
  lema: 'From the Palm to the World.',
  descripcion:
    'Holding empresarial especializado en la producción, industrialización, envasado y comercialización internacional de aceites y grasas vegetales de palma.',
  direccion: 'Cra 1 C No. 22-58, Edificio Bahía Centro',
  ciudad: 'Santa Marta, Colombia',
  email: 'info@moranogruppo.com',
  instagram: 'moranogruppo',
  instagramUrl: 'https://www.instagram.com/moranogruppo/',
  /** Google Analytics 4 (la misma propiedad que tenía la web anterior vía Site Kit). */
  gaId: 'G-11D4CBZ1ZM',
  /** Solo se mide en este dominio (no en morano2.vercel.app ni en local). */
  gaHost: 'moranogruppo.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Edificio+Bahia+Centro+Carrera+1C+22-58+Santa+Marta+Colombia',
  // Direcciones del grupo (contacto y pie). Datos enviados por el cliente.
  sedes: [
    {
      pais: 'Colombia',
      lineas: ['Cra 1 C No. 22-58, Edificio Bahía Centro', 'Santa Marta, Colombia'],
      maps: 'https://www.google.com/maps/search/?api=1&query=Edificio+Bahia+Centro+Carrera+1C+22-58+Santa+Marta+Colombia',
    },
    {
      pais: 'España',
      lineas: ['Paseo de la Castellana, 200', 'Madrid 28046, España'],
      maps: 'https://www.google.com/maps/search/?api=1&query=Paseo+de+la+Castellana+200+28046+Madrid',
    },
    {
      pais: 'Estados Unidos',
      lineas: ['7901 4th St N, STE 300', 'St. Petersburg, FL 33702'],
      maps: 'https://www.google.com/maps/search/?api=1&query=7901+4th+St+N+STE+300+St.+Petersburg+FL+33702',
    },
  ],
};

export const NAV = [
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#empresas', label: 'Empresas' },
  { href: '/productos-y-soluciones/', label: 'Productos y soluciones' },
  { href: '/#sostenibilidad', label: 'Sostenibilidad' },
  { href: '/noticias/', label: 'Noticias' },
  { href: '/#contacto', label: 'Contacto' },
];

export const HOME = {
  heroTitulo: ['From the Palm', 'to the World.'],
  heroTexto:
    'Holding empresarial especializado en la producción, industrialización, envasado y comercialización internacional de aceites y grasas vegetales de palma.',
  heroAmplia:
    'Un ecosistema de empresas que desarrolla soluciones sostenibles para las industrias alimentaria humana y animal, oleoquímica, cosmética y cuidado personal, farmacéutica, detergentes y productos de higiene, biocombustibles, bioenergía y múltiples aplicaciones industriales.',
  industriasTexto:
    'En Morano Gruppo impulsamos el progreso empresarial a través de la excelencia operativa, el compromiso socioambiental y la diversificación estratégica. Generamos valor tangible en industrias clave para el desarrollo económico e industrial.',
  industrias: [
    'Industria alimentaria humana',
    'Nutrición animal',
    'Oleoquímica',
    'Cosmética y cuidado personal',
    'Farmacéutica',
    'Detergentes e higiene',
    'Biocombustibles',
    'Bioenergía y biomasa',
  ],
  mision:
    'Transformamos el potencial de la palma en soluciones sostenibles que alimentan industrias, impulsan economías y generan bienestar para millones de personas alrededor del mundo.',
  vision:
    'Liderar la evolución global de las grasas y aceites vegetales, construyendo una compañía que marque el estándar de innovación, sostenibilidad y excelencia, llevando el potencial de Colombia desde la palma hacia el mundo.',
  sostenibilidad:
    'La sostenibilidad es un pilar estratégico de Morano Gruppo. Nuestro modelo de negocio integra eficiencia operativa, economía circular y estándares internacionales para desarrollar soluciones responsables que generan valor económico, social y ambiental.',
  ejes: [
    { titulo: 'Producción responsable', texto: 'Promovemos procesos eficientes que optimizan el uso de los recursos naturales, mejoran el desempeño operativo y reducen el impacto ambiental.' },
    { titulo: 'Economía circular', texto: 'Aprovechamos integralmente la palma mediante la valorización de sus subproductos, transformándolos en nuevas materias primas para diferentes industrias.' },
    { titulo: 'Energía renovable', texto: 'Impulsamos el aprovechamiento de biomasa como fuente de energía, contribuyendo a una producción más eficiente y a la reducción de emisiones.' },
    { titulo: 'Trazabilidad y transparencia', texto: 'Trabajamos bajo sistemas que garantizan el origen responsable de nuestras materias primas y el cumplimiento de los requisitos de los mercados internacionales.' },
  ],
  iscc:
    'Morano Oleo cuenta con la certificación ISCC EU, uno de los estándares internacionales más reconocidos para la sostenibilidad y la trazabilidad en cadenas de suministro de materias primas renovables. Esta certificación respalda nuestro compromiso con la producción responsable, la reducción de emisiones de gases de efecto invernadero y el cumplimiento de los requisitos exigidos por los mercados internacionales.',
  isccPuntos: ['Producción responsable y trazable', 'Reducción de emisiones de gases de efecto invernadero', 'Cumplimiento de requisitos de mercados internacionales'],
};
