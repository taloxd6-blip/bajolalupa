import { Article, Category } from '../types';

export const AUTHORS = [
  { id: 1, name: "Elena Santoro", avatarUrl: "https://picsum.photos/100/100?random=1", role: "Corresponsal Política" },
  { id: 2, name: "David Chen", avatarUrl: "https://picsum.photos/100/100?random=2", role: "Analista Económico" },
  { id: 3, name: "Sarah Jenkins", avatarUrl: "https://picsum.photos/100/100?random=3", role: "Editora de Tecnología" },
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    title: "Cumbre Climática en Ginebra: Acuerdos históricos para 2030",
    subtitle: "Los líderes del G20 firman un pacto sin precedentes para la reducción de emisiones, aunque los críticos advierten sobre la falta de sanciones claras.",
    category: Category.POLITICS,
    author: AUTHORS[0],
    publishedAt: new Date().toISOString(),
    isHero: true,
    imageUrl: "https://picsum.photos/1200/800?random=20",
    content: `
      <p>Tras tres días de intensas negociaciones a puerta cerrada, la Cumbre Climática de Ginebra ha concluido con un anuncio que podría cambiar el rumbo de la política medioambiental global.</p>
      
      <p>"Es un paso pequeño para la política, pero un salto gigante para la humanidad", declaró la presidencia de la cumbre. El acuerdo principal estipula una reducción del 45% en las emisiones de carbono para el año 2030, una meta significativamente más ambiciosa que los tratados anteriores.</p>
      
      <h3>Impacto Económico Inmediato</h3>
      <p>Los mercados asiáticos reaccionaron positivamente al anuncio, con un repunte en las acciones de empresas dedicadas a energías renovables. Sin embargo, el sector de los hidrocarburos enfrenta una incertidumbre renovada.</p>
      
      <p>Expertos señalan que la implementación será el verdadero desafío. Sin mecanismos de sanción vinculantes, el acuerdo corre el riesgo de convertirse en papel mojado, como ha sucedido en instancias previas.</p>
    `
  },
  {
    id: 2,
    title: "Inflación Global: ¿Estamos viendo la luz al final del túnel?",
    subtitle: "Los bancos centrales pausan la subida de tipos de interés ante señales de estabilización en los precios de consumo.",
    category: Category.ECONOMY,
    author: AUTHORS[1],
    publishedAt: "2023-10-23T14:30:00Z",
    imageUrl: "https://picsum.photos/800/600?random=21",
    content: "<p>Los últimos informes del FMI sugieren que las políticas monetarias restrictivas finalmente están surtiendo efecto. La inflación subyacente ha caído por tercer mes consecutivo...</p>"
  },
  {
    id: 3,
    title: "Revolución en la Medicina: IA detecta enfermedades años antes de los síntomas",
    subtitle: "Un nuevo estudio publicado en Nature demuestra cómo algoritmos predictivos están salvando vidas en etapas tempranas.",
    category: Category.TECHNOLOGY,
    author: AUTHORS[2],
    publishedAt: "2023-10-22T10:15:00Z",
    imageUrl: "https://picsum.photos/800/600?random=22",
    content: "<p>La inteligencia artificial ha dejado de ser una promesa futurista para convertirse en una herramienta clínica diaria. El nuevo sistema 'HealthAI' ha logrado predecir...</p>"
  },
  {
    id: 4,
    title: "Final de la Copa: Un choque de titanes que paralizará al mundo",
    subtitle: "El estadio está listo para recibir a las dos potencias del fútbol europeo en un duelo que promete ser histórico.",
    category: Category.SPORTS,
    author: AUTHORS[0],
    publishedAt: "2023-10-21T18:00:00Z",
    imageUrl: "https://picsum.photos/800/600?random=23",
    content: "<p>Las entradas se agotaron en minutos. La tensión entre ambas aficiones es palpable en las calles de la ciudad anfitriona...</p>"
  },
  {
    id: 5,
    title: "El Renacimiento del Cine Independiente",
    subtitle: "Festivales locales reportan asistencia récord mientras las grandes superproducciones luchan en taquilla.",
    category: Category.CULTURE,
    author: AUTHORS[2],
    publishedAt: "2023-10-20T08:00:00Z",
    imageUrl: "https://picsum.photos/800/600?random=24",
    content: "<p>¿Está el público cansado de las secuelas? Los datos sugieren un cambio en el apetito cultural hacia historias más humanas y menos efectos especiales...</p>"
  },
  {
    id: 6,
    title: "Tensiones Diplomáticas en el Mar del Sur",
    subtitle: "Nuevas maniobras navales incrementan la preocupación de los organismos internacionales.",
    category: Category.WORLD,
    author: AUTHORS[1],
    publishedAt: "2023-10-19T12:00:00Z",
    imageUrl: "https://picsum.photos/800/600?random=25",
    content: "<p>El despliegue de la flota ha sido calificado como 'rutinario' por el gobierno, pero los países vecinos han elevado protestas formales ante la ONU...</p>"
  }
];