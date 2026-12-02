export type Lang = "es" | "en";

// ── Business info (verified only: nothing else is invented) ──
export const BIZ = {
  name: "FLOW AUTO DETAILING",
  wa: "15513583791",
  phone: "551-358-3791",
  ig: "https://www.instagram.com/flow_auto_detailing/",
  handle: "@flow_auto_detailing",
  followers: "11.4K",
  areas: ["Jersey City, NJ", "New York", "New Jersey", "Pennsylvania"],
};
export const waLink = (msg: string) => `https://wa.me/${BIZ.wa}?text=${encodeURIComponent(msg)}`;

// ── Portfolio: replace/add real project media here. `src` lives in /public. ──
// type "video" supports `poster`. span = grid layout classes (12-col grid).
export type WorkItem = {
  src: string; type: "image" | "video"; cat: "detailing" | "paint" | "interior" | "engine" | "calipers" | "tint";
  poster?: string; span: string; aspect: string; alt: { es: string; en: string };
};
export const WORK: WorkItem[] = [
  { src: "/images/polish.png", type: "image", cat: "paint", span: "md:col-span-12", aspect: "aspect-[21/9]",
    alt: { es: "Pulido de pintura con máquina sobre el capó de un vehículo", en: "Machine polishing the paint on a vehicle hood" } },
  { src: "/images/red-car.png", type: "image", cat: "detailing", span: "md:col-span-7", aspect: "aspect-[3/2]",
    alt: { es: "Superdeportivo rojo con acabado impecable y gotas de agua", en: "Red supercar with a flawless finish and water beading" } },
  { src: "/images/interior.png", type: "image", cat: "interior", span: "md:col-span-5", aspect: "aspect-[4/5] md:aspect-auto md:h-full",
    alt: { es: "Detallado interior del tablero con cepillo", en: "Interior dashboard detailing with a brush" } },
];

// ── Services: add `img` to show a real photo for a service ──
export const SERVICES: { id: string; img?: string; pos?: string }[] = [
  { id: "detailing", img: "/images/interior.png", pos: "60% 50%" },
  { id: "engine" },
  { id: "calipers" },
  { id: "paint", img: "/images/polish.png", pos: "40% 50%" },
  { id: "tint" },
];

const es = {
  nav: ["Inicio", "Servicios", "Nuestro Trabajo", "Nosotros", "Ubicación", "Contacto"],
  book: "RESERVAR AHORA",
  menu: "Menú",
  hero: { label: "JERSEY CITY, NJ · SERVICIO MÓVIL NY / NJ / PA", l1: "TU AUTO.", l2: "NUESTRO ARTE.", l3: "RESULTADOS QUE SE NOTAN.",
    sub: "Detallado automotriz profesional donde estés. Llevamos el cuidado, la precisión y el acabado de alto nivel directamente hasta tu ubicación.",
    cta1: "RESERVAR POR WHATSAPP", cta2: "VER NUESTRO TRABAJO", tag: "DETALLADO · CORRECCIÓN DE PINTURA · WINDOW TINT", scroll: "DESLIZA" },
  services: { label: "NUESTROS SERVICIOS", title: "PRECISIÓN EN CADA DETALLE.", cta: "CONSULTAR ESTE SERVICIO",
    msg: (s: string) => `Hola FLOW AUTO DETAILING, me gustaría consultar sobre el servicio de ${s}. ¿Podrían darme más información?`,
    items: {
      detailing: { n: "Detallado Automotriz", d: "Un cuidado profundo para mantener tu vehículo limpio, fresco y con una apariencia impecable." },
      engine: { n: "Lavado de Motor", d: "Atención especializada para la limpieza del compartimento del motor." },
      calipers: { n: "Detallado de Calipers", d: "Un detalle visual que aporta personalidad y carácter a tu vehículo." },
      paint: { n: "Corrección de Pintura", d: "Un servicio enfocado en mejorar la apariencia de la pintura y recuperar su acabado visual." },
      tint: { n: "Window Tint", d: "Una opción para personalizar la apariencia de tu vehículo con polarizado de ventanas." },
    } as Record<string, { n: string; d: string }> },
  work: { label: "NUESTRO TRABAJO", title: "NO LO DIGAS. MUÉSTRALO.", all: "Todo", close: "Cerrar", prev: "Anterior", next: "Siguiente",
    cats: { detailing: "Detallado", paint: "Pintura", interior: "Interior", engine: "Motor", calipers: "Calipers", tint: "Tint" } as Record<string, string> },
  why: { label: "POR QUÉ FLOW", title: "EL DETALLE LO CAMBIA TODO.", items: [
    { n: "Servicio móvil", d: "Vamos hasta donde estés en nuestras áreas de servicio." },
    { n: "Atención al detalle", d: "Cada servicio se enfoca en el cuidado y la presentación de tu vehículo." },
    { n: "Enfoque profesional", d: "Trabajamos para ofrecer una experiencia de detallado cuidada y de calidad." },
    { n: "Cobertura regional", d: "Servicio disponible en Jersey City y áreas de NY, NJ y PA." } ] },
  ig: { label: "SÍGUENOS", title: "FLOW EN MOVIMIENTO.", followers: "seguidores", cta: "SEGUIR EN INSTAGRAM", note: "Datos del perfil de Instagram." },
  area: { label: "NUESTRA ZONA", title: "LLEGAMOS HASTA DONDE ESTÉS.",
    copy: "Desde Jersey City hasta diferentes áreas de Nueva York, Nueva Jersey y Pensilvania, llevamos nuestro servicio móvil de detailing hasta tu ubicación.", base: "Base" },
  booking: { title: "TU AUTO MERECE UN NUEVO NIVEL.", copy: "¿Listo para darle a tu vehículo el cuidado que merece? Escríbenos y consulta por tu próximo servicio.",
    cta: "RESERVAR POR WHATSAPP", ig: "CONSULTAR POR INSTAGRAM",
    msg: "Hola FLOW AUTO DETAILING, me gustaría consultar sobre sus servicios de detailing. ¿Podrían darme más información?" },
  contact: { title: "HABLEMOS DE TU PRÓXIMO DETAILING.", area: "Zona de servicio",
    f: { name: "Nombre", phone: "Teléfono", email: "Email", vehicle: "Vehículo", service: "Servicio de interés", location: "Ubicación", message: "Mensaje", choose: "Selecciona un servicio" },
    send: "ENVIAR CONSULTA", sending: "ENVIANDO…", req: "Este campo es obligatorio.", badEmail: "Escribe un email válido.", badPhone: "Escribe un teléfono válido.",
    ok: "Consulta enviada. Te responderemos pronto.", fail: "No pudimos enviar la consulta desde el formulario. Envíala directamente por WhatsApp.", wa: "ENVIAR POR WHATSAPP",
    waMsg: (d: Record<string, string>) => `Hola FLOW AUTO DETAILING, soy ${d.name}. Teléfono: ${d.phone}.${d.vehicle ? ` Vehículo: ${d.vehicle}.` : ""}${d.service ? ` Servicio: ${d.service}.` : ""}${d.location ? ` Ubicación: ${d.location}.` : ""} ${d.message}` },
  footer: { desc: "Servicio móvil de detailing automotriz en Jersey City y áreas de NY, NJ y PA.", links: "Navegación", areas: "Zonas", social: "Contacto", rights: "Todos los derechos reservados." },
};

const en: typeof es = {
  nav: ["Home", "Services", "Our Work", "About", "Location", "Contact"],
  book: "BOOK NOW",
  menu: "Menu",
  hero: { label: "JERSEY CITY, NJ · MOBILE SERVICE NY / NJ / PA", l1: "YOUR CAR.", l2: "OUR CRAFT.", l3: "RESULTS YOU CAN SEE.",
    sub: "Professional automotive detailing wherever you are. We bring precision, care and a premium finish directly to your location.",
    cta1: "BOOK ON WHATSAPP", cta2: "VIEW OUR WORK", tag: "DETAILING · PAINT CORRECTION · WINDOW TINT", scroll: "SCROLL" },
  services: { label: "OUR SERVICES", title: "PRECISION IN EVERY DETAIL.", cta: "ASK ABOUT THIS SERVICE",
    msg: (s: string) => `Hello FLOW AUTO DETAILING, I'd like to ask about your ${s} service. Could you send me more information?`,
    items: {
      detailing: { n: "Auto Detailing", d: "Thorough care to keep your vehicle clean, fresh and looking its best." },
      engine: { n: "Engine Wash", d: "Specialized attention for cleaning your vehicle's engine bay." },
      calipers: { n: "Brake Caliper Detailing", d: "A visual upgrade that adds personality and character to your vehicle." },
      paint: { n: "Paint Correction", d: "A service focused on improving the appearance of your vehicle's paintwork and finish." },
      tint: { n: "Window Tint", d: "Customize your vehicle's appearance with professional window tinting." },
    } },
  work: { label: "OUR WORK", title: "DON'T TELL. SHOW.", all: "All", close: "Close", prev: "Previous", next: "Next",
    cats: { detailing: "Detailing", paint: "Paint", interior: "Interior", engine: "Engine", calipers: "Calipers", tint: "Tint" } },
  why: { label: "WHY FLOW", title: "DETAIL CHANGES EVERYTHING.", items: [
    { n: "Mobile service", d: "We come to you across our service areas." },
    { n: "Attention to detail", d: "Every service focuses on the care and presentation of your vehicle." },
    { n: "Professional approach", d: "We work to deliver a careful, quality detailing experience." },
    { n: "Regional coverage", d: "Available in Jersey City and areas of NY, NJ and PA." } ] },
  ig: { label: "FOLLOW OUR WORK", title: "FLOW IN MOTION.", followers: "followers", cta: "FOLLOW ON INSTAGRAM", note: "Based on Instagram profile information." },
  area: { label: "SERVICE AREA", title: "WE COME TO YOU.",
    copy: "From Jersey City to locations across New York, New Jersey and Pennsylvania, we bring our mobile detailing service directly to you.", base: "Base" },
  booking: { title: "YOUR CAR DESERVES A NEW LEVEL.", copy: "Ready to give your vehicle the care it deserves? Message us and ask about your next service.",
    cta: "BOOK ON WHATSAPP", ig: "ASK ON INSTAGRAM",
    msg: "Hello FLOW AUTO DETAILING, I'd like to ask about your detailing services. Could you send me more information?" },
  contact: { title: "LET'S TALK ABOUT YOUR NEXT DETAIL.", area: "Service area",
    f: { name: "Full Name", phone: "Phone", email: "Email", vehicle: "Vehicle", service: "Service Interested In", location: "Location", message: "Message", choose: "Select a service" },
    send: "SEND ENQUIRY", sending: "SENDING…", req: "This field is required.", badEmail: "Enter a valid email.", badPhone: "Enter a valid phone number.",
    ok: "Enquiry sent. We'll get back to you soon.", fail: "We couldn't send the form right now. Send it directly on WhatsApp instead.", wa: "SEND ON WHATSAPP",
    waMsg: (d: Record<string, string>) => `Hello FLOW AUTO DETAILING, I'm ${d.name}. Phone: ${d.phone}.${d.vehicle ? ` Vehicle: ${d.vehicle}.` : ""}${d.service ? ` Service: ${d.service}.` : ""}${d.location ? ` Location: ${d.location}.` : ""} ${d.message}` },
  footer: { desc: "Mobile auto detailing in Jersey City and areas of NY, NJ and PA.", links: "Navigate", areas: "Areas", social: "Contact", rights: "All rights reserved." },
};

export const T = { es, en };
export const NAV_IDS = ["top", "servicios", "trabajo", "nosotros", "ubicacion", "contacto"];
