export const STORE_URL = 'https://kafkatech.online/accesorios-kafka/stores?id=17'
export const INSTAGRAM_URL = 'https://www.instagram.com/arqui.pets/'
export const TIKTOK_URL = 'https://www.tiktok.com/@arquipets.pe'
export const EMAIL = 'ventas@arquipetsperu.com'

const WHATSAPP_NUMBER = '51991859277'
export const WHATSAPP_DISPLAY = '+51 991 859 277'
const MESSAGES = {
  general: '¡Hola, Arquipets! Me gustaría recibir más información sobre sus productos.',
  custom: '¡Hola, Arquipets! Estoy interesado en cotizar un diseño personalizado para mi gato.',
  artistic: '¡Hola, Arquipets! Me gustaría recibir información sobre sus árboles artísticos.',
}

export function whatsappUrl(context = 'general') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGES[context])}`
}

export const categories = [
  { name: 'Torres y gimnasios', image: 'torres', description: 'Distintas alturas para trepar, rascar y descansar.' },
  { name: 'Circuitos de pared', image: 'circuitos', description: 'Repisas, puentes y refugios que aprovechan el espacio vertical.' },
  { name: 'Árboles artísticos', image: 'arboles', description: 'Ramas naturales que se convierten en refugios y miradores.' },
  { name: 'Marcos decorativos', image: 'marcos', description: 'Ramas y plataformas enmarcadas que se fijan a la pared.' },
  { name: 'Maceteros', image: 'maceteros', description: 'Piezas que reúnen vegetación y plataformas para gatos.' },
  { name: 'Hamacas y accesorios', image: 'hamacas', description: 'Hamacas, rascadores y piezas para completar su rincón.' },
]

export const products = [
  { name: 'Torre Hera', image: 'hera', type: 'Torre · 100 cm', description: 'Dos repisas, dos rascadores y una caseta en pino radiata.' },
  { name: 'Torre Hera Plus', image: 'hera-plus', type: 'Torre · 132 cm', description: 'Una torre de pino radiata con hamaca, caseta, dos repisas y tres rascadores.' },
  { name: 'Torre Maui', image: 'maui', type: 'Torre · 190 cm', description: 'Cinco rascadores y dos casetas en una estructura de pino radiata.' },
  { name: 'Torre Lito', image: 'lito', type: 'Torre · 180 cm', description: 'Dos casetas y una base de 70 × 70 cm en pino radiata.' },
  { name: 'Set Ozzy', image: 'ozzy', type: 'Circuito de pared', description: 'Hamaca de 64 cm, puente de cinco pasos, caja y repisa de pino radiata.' },
  { name: 'Set Oreo', image: 'oreo', type: 'Circuito de pared', description: 'Hamaca de 74 cm, escalera de tres pasos, refugio, rascador y dos repisas.' },
]

export const projects = [
  { image: 'proyecto-ventana', caption: 'Miradores junto a la ventana', alt: 'Dos gatos descansan en repisas de madera junto a una ventana' },
  { image: 'proyecto-dormitorio', caption: 'Circuito sobre el cabecero', alt: 'Repisas, rascador y hamaca de madera instalados sobre una cama' },
  { image: 'proyecto-descanso', caption: 'Circuito en esquina', alt: 'Circuito de madera instalado en dos paredes de un dormitorio' },
  { image: 'proyecto-puente', caption: 'Refugio en altura', alt: 'Gato negro en una caseta de pared junto a una rampa' },
  { image: 'proyecto-hamaca', caption: 'Hamaca de pared', alt: 'Gato recostado en una hamaca montada sobre un televisor' },
]

export const questions = [
  { question: '¿Qué es la gatificación?', answer: 'Es adaptar tu hogar con lugares para trepar, rascar, esconderse, observar y descansar. Puedes empezar con una sola repisa o crear un circuito completo que aproveche las paredes.' },
  { question: '¿Realizan diseños personalizados?', answer: 'Sí. Diseñamos propuestas en 3D según las medidas del espacio, el número de gatos, sus necesidades y tu presupuesto. Puedes revisar el diseño antes de que pase a fabricación.' },
  { question: '¿Qué materiales utilizan?', answer: 'Las torres y los circuitos prediseñados se fabrican en pino radiata. En la línea artística usamos maderas naturales, como guayabo, eucalipto y pino, según la pieza.' },
  { question: '¿Cómo puedo solicitar una cotización?', answer: 'Escríbenos por WhatsApp. Para un circuito a medida, envíanos fotos y medidas del espacio, tu distrito, el número de gatos, un presupuesto aproximado y cualquier pieza que quieras incluir.' },
  { question: '¿Realizan instalaciones?', answer: 'Sí. Los circuitos prediseñados del catálogo incluyen instalación. Para un diseño a medida, consulta por el servicio y la coordinación en tu distrito.' },
]
