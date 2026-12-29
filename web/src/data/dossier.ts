// ─────────────────────────────────────────────────────────────────────────────
// CONTENIDO DEL DOSSIER DEL CORO
//
// Este archivo es la ÚNICA fuente de los textos del dossier. Lo usan:
//   · la página web        → /dossier            (src/pages/dossier/index.astro)
//   · la versión para PDF  → /dossier/imprimir   (src/pages/dossier/imprimir.astro)
//
// Cómo editar:
//   · Los textos admiten <em>cursiva</em> y <strong>negrita</strong>.
//   · Lo que va entre dobles corchetes [[así]] es un DATO PENDIENTE: en la web
//     y en el PDF se ve resaltado para que se note que falta. Al sustituirlo
//     por el dato real, quita también los corchetes.
//   · Los campos a `null` (foto o bio del director) muestran
//     un recuadro "Aquí iría…". Al rellenarlos, el recuadro desaparece solo.
//   · Mientras quede algo pendiente, la página no se indexa en Google.
//
// Después de cambiar algo, regenera el PDF con:  npm run dossier:pdf
// ─────────────────────────────────────────────────────────────────────────────

export const PDF_DOSSIER = '/dossier-coro-diatessaron.pdf';

// Fotos del dossier (salen de la galería de la web)
export const fotos = {
  portada: { src: '/images/galeria/foto8.jpg', alt: 'Coro Diatessaron en concierto' },
  grupo: { src: '/images/galeria/foto6.jpg', alt: 'El Coro Diatessaron antes de un concierto' },
  aniversario: { src: '/images/galeria/aniversario-15.jpg', alt: 'Foto de familia del 15º aniversario del Coro Diatessaron' },
  concierto: { src: '/images/galeria/foto5.jpg', alt: 'Concierto Destellos — Northern Lights' },
};

// Cifras: salen del propio texto y del historial de la web
export const cifras: { antes?: string; num: string; label: string }[] = [
  { num: '2010', label: 'Año de fundación' },
  { antes: 'más de', num: '30', label: 'Voces en la plantilla' },
  { num: '14', label: 'Programas temáticos' },
  { num: '+90', label: 'Actuaciones' },
  { num: '9', label: 'Premios en certámenes' },
];

// ── TEXTOS DEL CORO ──────────────────────────────────────────────────────────
// «Italia» y la fecha de entrada en FECOREM salen del dossier «Timor et Dolor» corregido (29/12/2026).
// Texto tal cual lo redactaron Mayte y el coro (versión del email del 30/09/2026).
// Solo se han corregido erratas: "ahir" → "ahora", "las particulares" →
// "las particularidades" y "Castilla la Mancha" → "Castilla-La Mancha".
// Mismos párrafos que el original, con dos cambios decididos en diciembre de 2026:
// «unas 30 personas» → «más de 30 personas», y se quita el recuento de obras y
// compositores («con casi XXX obras de más de XX compositores») por no tener el dato.

export const presentacion = [
  `El Coro Diatessaron nació de un grupo de cantantes y amigos que se reunieron en torno al proyecto del director Tomeu Quetgles-Roca en el año 2010. En sus inicios Diatessaron se estrenó con 13 coralistas pero en la actualidad la plantilla se compone ya de más de 30 personas, siendo algunos de sus miembros a su vez directores en otras agrupaciones corales de la región. Y es que este coro ha estado siempre orientado a ofrecer a cantantes con amplia experiencia coral la posibilidad de abordar diferentes repertorios de alto nivel, por lo que atrae a cantantes de diversas localidades a lo largo de toda la Región, e incluso de Castilla-La Mancha y la Comunidad Valenciana, que no dudan en acudir a su cita, usualmente quincenal, en la localidad murciana de Molina de Segura, donde se encuentra su sede prácticamente desde la fundación del coro.`,
  `Preparan generalmente uno o dos programas por curso, mayoritariamente de representaciones a capela, aunque también han trabajado con acompañamiento instrumental, incluyendo en varias ocasiones proyectos con orquesta sinfónica. Poseen un amplio repertorio tanto de música sacra como de profana, de diferentes estilos y épocas, abordando piezas desde el Renacimiento, pasando por el Barroco y el Romanticismo, hasta los diversos estilos de la música Contemporánea.`,
];

export const tematica = `Una característica fundamental del Coro Diatessaron es el presentar siempre proyectos con una temática destacada, e incluso si es posible, con cierta intención divulgativa. En este sentido, por supuesto han montado los habituales conciertos sobre un autor en concreto (por ejemplo sobre Tomás Luis de Victoria -en su programa de músicas marianas de este autor "Ad te suspiramus"-, o sobre John Rutter -del que han interpretado tanto su "Requiem" como su "Magnificat"-), o en torno a una zona geográfica determinada (como los autores del eje del Báltico reunidos en el proyecto "Läänemeri", los del este del telón de acero que conformaron "Encadenados", o su recorrido por la historia de la música norteamericana realizado en "Western"). También han presentado proyectos con una temática textual, como el de "Músicas nocturnas" (piezas de diversos autores que han escrito sobre la magia especial de la noche y su uso metafórico), "Mano de artista" (todo con piezas donde se musicalizaban obras concebidas como poemas), o "Destellos" (donde han reunido compositores que con su música pretendían evocar una imagen visual). Y en su faceta más analítica, han presentado programas como "Metamorfosis" (confrontando a autores separados por siglos -uno renacentista y otro romántico o contemporáneo- que escribían sus notas sobre un mismo texto religioso), o "Conexiones" (donde han analizado las particularidades de la música sacra coral cristiana, ortodoxa, protestante y judía).`;

export const reinterpretar = [
  `Otra constante en el coro es que, en su búsqueda incesante de la superación, frecuentemente se han reinterpretado obras de proyectos anteriores, tras la reevaluación del director que, en su formación continuada, llega a visualizar ciertas piezas o pasajes de una manera diferente, o que incluso ha tenido la ocasión de tratarlas con el propio compositor y quiere aplicar su visión en una nueva versión, o porque se encuentra ante una plantilla más numerosa que le permite reafrontar un reto pasado con una mayor satisfacción.`,
  `Así que, aunque montan sus conciertos principalmente incorporando nuevas piezas al repertorio, siempre que la temática lo permita intentan también recuperar alguna obra destacada de conciertos pasados, y trabajar la idea de que, en la música, o mejor dicho "en la buena música", se puede bucear sin fin y nunca dejar de disfrutar y de aprender.`,
];

export const trayectoria = `Además de sus numerosas actuaciones por toda la Región de Murcia, ha llevado sus voces a otras comunidades como Cataluña, Castilla-La Mancha, Aragón, Comunidad Valenciana y Baleares (puntualmente incluso al extranjero -Italia-), incluyendo su participación en diversos concursos corales a nivel nacional (experiencia que ahora mismo tienen aparcada aunque no descartan volver a entrar en el circuito), donde ha obtenido varios galardones:`;

// Premios del original, uno por línea y con el año aparte (así cada viñeta se lee sola).
// Solo se han movido palabras de sitio: el año va delante y se quitan los "y" y ";" de enlace.
// Ojo: el original no repite el premio de Rojales 2012; se mantiene "Tercer Premio en ambos".
export const premios = [
  { año: '2012', texto: 'Tercer Premio en el XLII Certamen coral de Ejea de los Caballeros y en el XXXIV Certamen de Nanas y Villancicos Villa de Rojales' },
  { año: '2014', texto: 'Primer Premio en el III Certamen Coral de Música Sacra Villa de Redován' },
  { año: '2015', texto: 'Segundo Premio en el XXXV Certamen Coral “Fira de Tots Sants” de Cocentaina' },
  { año: '2016', texto: 'Primer Premio en el V Certamen Coral de Música Sacra Villa de Redován' },
  { año: '2018', texto: 'Segundo Premio en el XLVII Certamen coral de Ejea de los Caballeros' },
  { año: '2018', texto: 'Primer Premio en el XL Certamen de Nanas y Villancicos Villa de Rojales' },
  { año: '2019', texto: 'Primer Premio en el XXXIX Certamen Coral “Fira de Tots Sants” de Cocentaina' },
  { año: '2022', texto: 'Segundo Premio en el XXVI Certamen Internacional de Villancicos de Molina de Segura (tras el parón por la pandemia)' },
];

// Del currículum del coro en el dossier «Timor et Dolor» (versión corregida de Mayte, 29/12/2026), tal cual.
// Solo se ha corregido la errata "ORSM" → "OSRM".
export const estreno = `Recientemente, el Coro Diatessaron ha participado en el estreno de la Pasión según San Juan de Juan Miguel Murani, junto a Vox Musicalis y a la OSRM (en febrero de 2026). Uno de sus próximos proyectos será el estreno en Yecla del Réquiem de Diego Corraliza, junto con las mismas agrupaciones. Y también preparan, ya en solitario, un programa sobre los más destacados compositores murcianos o relacionados con la Región.`;

export const cierre = `Recientemente ha celebrado el 15º aniversario de su primer concierto (la situación mundial en 2020 no permitía celebrar la década), reuniendo para ello a los actuales cantantes con antiguos miembros que se han desplazado de diversos puntos de la geografía nacional e incluso del extranjero, simplemente para aprovechar la oportunidad de ese reencuentro. Y es que Diatessaron no ofrece solo una interesante opción dentro del mundo coral, sino que es también una agrupación de personas que comparten emociones, que se divierten juntos (tanto haciendo música como en aspectos más puramente sociales), que no busca la confrontación ni entra en ideologías ni destaca diferencias de opinión. Que se reúne por amor a la música... y disfruta de esa forma de conexión especial.`;

// Programas del coro (títulos y años del historial de la web), en lugar de carteles
export const programas = [
  { año: '2011', titulo: 'Europa Atlántica' },
  { año: '2012', titulo: 'Ad te suspiramus' },
  { año: '2013', titulo: 'Encadenados' },
  { año: '2015', titulo: 'Músicas nocturnas' },
  { año: '2016', titulo: 'Jardín de Afrodita' },
  { año: '2017', titulo: 'Ver Sacrvm' },
  { año: '2018', titulo: 'Läänemeri' },
  { año: '2019', titulo: 'Mano de artista' },
  { año: '2021', titulo: 'Fons amoris' },
  { año: '2022', titulo: 'Cælis Carmina' },
  { año: '2023', titulo: 'Destellos' },
  { año: '2024', titulo: 'Metamorfosis' },
  { año: '2025', titulo: 'Western' },
  { año: '2026', titulo: 'Conexiones' },
];

// ── BIO DEL DIRECTOR ─────────────────────────────────────────────────────────
// Tal cual la envió el director (mismos párrafos, sin cambios de redacción).
// Solo se ponen en cursiva los títulos de las obras.
// La foto sale del dossier «Timor et Dolor» (dic. 2026). Es pequeña (255 × 330 px):
// si el director envía una mejor, basta con cambiar el archivo.
export const director = {
  nombre: 'Tomeu Quetgles-Roca',
  foto: { src: '/images/dossier/tomeu-quetgles-roca.jpg', alt: 'Tomeu Quetgles-Roca, director del Coro Diatessaron' } as null | { src: string; alt: string },
  bio: [
    `Natural de Bunyola (Mallorca). Es titulado superior en las especialidades de Piano, Solfeo, Música de cámara y Dirección orquestal. Se ha formado en dirección coral, dentro y fuera de España, con los maestros Manuel Cabero, Christian Grube, Josep Vila, Gary Graden, Celso Antunes, Johan Duijck, Néstor Andrenacci, Martin Schmidt, David Lawrence, Néstor Zadoff, Vytautas Miškinis, Brady Allred, Marco Antonio García de Paz, Ambrož Čopi, y Florian Helgath (2022).`,
    `En el campo de la composición coral cabe destacar un Primer Premio (2008) en el Concurso de la FCEC (Catalunya) con su obra <em>Mes d’aquest somni</em>, el Gold Prize en la George Bizet International Music Competition de 2025, con <em>Ave Maria n.2</em> -estrenada por la Capella de la Seu de Mallorca-, y el Primer Premio en la 13ª Swiss International Music Competition (2025) con <em>Regina cæli</em>. En diciembre el Cor Pedrell de Barcelona estrenó su <em>O magnum mysterium</em>.`,
    `Ha sido jurado en varias ediciones del Certamen Nacional de Habaneras Ciudad de Totana y en el 2º Certamen Coral de Binissalem (Mallorca).`,
    `En 2018 obtuvo el premio a mejor director en el Certamen Coral de Ejea de los Caballeros (Zaragoza). Desde 2017 dirige la Coral Vox Musicalis, que fue el coro ganador del Certamen de Villancicos Villa de Molina en 2021; Ha sido director asistente de Josep Vila en el Cor Lieder Càmera (Sabadell) entre 2019 y 2022, así como asistente de Marco Antonio García de Paz en el Joven Coro de Andalucía en dos ocasiones (2019 y 2021). Ha impartido talleres de dirección coral para la Federación de Coros de la Región de Murcia. Ha sido director de varias formaciones corales y orquestales en Catalunya. Ha dirigido varias obras del repertorio sinfónico-coral, entre las que cabe destacar el <em>Requiem</em> de John Rutter (2011) con la Coral Vox Musicalis (Totana) y la Orquesta de cámara de Cartagena en el ciclo Espacios Sonoros. En 2016 dirigió la <em>Messa di Gloria</em> de Puccini con la Coral Sant Cugat, formación que dirigió durante 11 años. Durante el curso 22-23 estuvo al frente de la OSRM, junto a Vox Musicalis y a Diatessaron, con motivo del 25º aniversario de la Coral Vox Musicalis, interpretando el <em>Magnificat</em> y el <em>Requiem</em> de Rutter. En 2026 ha dirigido el estreno de la <em>Pasión según San Juan</em> de Juan Miguel Murani, con las mismas tres formaciones. Ha sido repertorista de Canto en el Conservatorio Superior del Liceu en Barcelona entre 2010 y 2022, y profesor de Educación Auditiva en el Conservatorio Superior “Manuel Massotti” de Murcia entre 2023 y 2025.`,
  ] as null | string[],
};

export const contacto = {
  email: 'corodiatessaron@gmail.com',
  web: 'corodiatessaron.es',
  instagram: { url: 'https://www.instagram.com/corodiatessaron', label: '@corodiatessaron' },
  facebook: { url: 'https://www.facebook.com/CoroDiatessaron', label: 'CoroDiatessaron' },
  sede: 'Molina de Segura (Murcia)',
  federacion: 'Desde septiembre de 2012, miembro de la Federación de Coros de la Región de Murcia (FECOREM)',
};

// ── Utilidades ───────────────────────────────────────────────────────────────

// Convierte los [[datos pendientes]] en un resaltado visible
export const conPendientes = (html: string) =>
  html.replace(/\[\[(.+?)\]\]/g, '<mark class="pendiente" title="Dato pendiente">$1</mark>');

// Nº de huecos por rellenar (si es > 0, la página no se indexa)
export const pendientes = (() => {
  const textos = [
    ...presentacion, tematica, ...reinterpretar, trayectoria, estreno, cierre,
    ...cifras.map(c => c.num), ...(director.bio ?? []),
  ].join(' ');
  return (textos.match(/\[\[/g)?.length ?? 0)
    + (director.foto ? 0 : 1)
    + (director.bio ? 0 : 1);
})();
