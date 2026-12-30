export type Lang = 'es' | 'en' | 'fr';
export type PageId = 'home' | 'services' | 'shop' | 'photos' | 'thanks';
export const langs: Lang[] = ['es', 'en', 'fr'];
export const htmlLang: Record<Lang, string> = { es: 'es-MX', en: 'en', fr: 'fr' };
export const langName: Record<Lang, string> = { es: 'Español', en: 'English', fr: 'Français' };

export const routes: Record<PageId, Record<Lang, string>> = {
  home: { es: '/', en: '/en/', fr: '/fr/' },
  services: { es: '/servicios/', en: '/en/services/', fr: '/fr/services/' },
  shop: { es: '/tienda/', en: '/en/shop/', fr: '/fr/boutique/' },
  photos: { es: '/fotos/', en: '/en/photos/', fr: '/fr/photos/' },
  thanks: { es: '/gracias/', en: '/en/thank-you/', fr: '/fr/merci/' },
};

const es = {
  tagline: 'Spa de mascotas',
  nav: { services: 'Servicios y precios', shop: 'Tienda', photos: 'Fotos', book: 'Reservar' },
  skip: 'Ir al contenido', menu: 'Menú', close: 'Cerrar', language: 'Idioma',
  meta: {
    home: ['Pensión y cuidado de mascotas en Ixtapa-Zihuatanejo | Patitas', 'Pensión para perros, baño y estética canina en Ixtapa y Zihuatanejo. Cuidamos a tu mascota mientras viajas o cuando necesita un baño. Reserva por WhatsApp.'],
    services: ['Pensión, baño y estética canina en Zihuatanejo: precios | Patitas', 'Precios de pensión, baño y estética para mascotas en Ixtapa-Zihuatanejo. Mira qué cambia el precio y pide el de tu mascota por WhatsApp.'],
    shop: ['Tienda | Patitas', 'Correas y arneses artesanales mexicanos, hechos con un taller local.'],
    photos: ['Fotos de mascotas en Ixtapa-Zihuatanejo | Patitas', 'Fotos y videos de las mascotas que pasan por Patitas en Ixtapa-Zihuatanejo.'],
    thanks: ['Gracias | Patitas', 'Tu pedido en Patitas.'],
  },
  hero: {
    place: 'Pensión y cuidado de mascotas en Ixtapa-Zihuatanejo', title: '¡No salgas, nosotros vamos!',
    text: 'Baño, estética y pensión para perros y otros animales de compañía en Ixtapa-Zihuatanejo.',
    book: 'Reservar por WhatsApp', prices: 'Ver precios',
    pick: 'Elige un servicio', pause: 'Pausar', play: 'Reproducir', more: 'Más sobre este servicio',
  },
  prices: {
    heading: 'El precio de tu mascota', title: 'Cada mascota tiene su precio', lead: 'Lo calculamos para tu perro, no con una tabla fija. Esto es lo que lo cambia:',
    factors: { size: ['Tamaño', 'Un perro grande pide más tiempo y más espacio que uno chico.'], behavior: ['Comportamiento', 'Con un perro tranquilo se avanza rápido. Con uno nervioso vamos despacio y con pausas.'], coat: ['Tipo de pelo', 'El pelo largo, rizado o con nudos lleva más trabajo que el corto.'] },
    guide: 'Precios aproximados, en pesos mexicanos (MXN)', night: 'por noche', service: 'Servicio', size: 'Tamaño', s: 'Chico', m: 'Mediano', l: 'Grande',
    note: 'Son rangos para perros. El precio del tuyo te lo confirmamos por WhatsApp.', ask: 'Pedir mi precio',
    other: '¿Tienes gato, conejo u otro animal? Escríbenos y te damos el precio.', short: 'Precio según tu mascota.', book: 'Reservar',
  },
  servicesPage: { title: 'Cuidado de mascotas en Ixtapa-Zihuatanejo: servicios y precios', lead: 'Pensión, baño y estética para perros y otros animales de compañía.' },
  care: { title: 'Cuidamos a tu mascota en Ixtapa y Zihuatanejo', lead: 'Vivas aquí o vengas de vacaciones, elige lo que necesita tu perro, tu gato u otro animal de compañía.', faq: 'Preguntas frecuentes' },
  shop: {
    title: 'Correas y arneses hechos a mano', lead: 'Piezas artesanales mexicanas que elegimos junto con un taller local.',
    cta: 'Ver la tienda', sample: 'Productos y precios de ejemplo. Las piezas reales y sus fotos llegan pronto.',
    drawing: 'Dibujo, foto pendiente', option: 'Medida', add: 'Agregar', added: 'Agregado al carrito',
    pickup: 'Recoges tu pedido en Ixtapa-Zihuatanejo. Acordamos el día y la hora por WhatsApp.',
    delivery: 'Entregamos en Ixtapa-Zihuatanejo.',
    pay: 'Pago seguro con Stripe, en pesos mexicanos.',
  },
  cart: {
    title: 'Tu carrito', open: 'Carrito', empty: 'Tu carrito está vacío.', emptyCta: 'Ver correas y arneses',
    total: 'Total', pay: 'Pagar', paying: 'Abriendo el pago…', less: 'Quitar uno', more: 'Agregar uno', remove: 'Eliminar',
    closed: 'El pago en línea todavía no está abierto. Mándanos tu lista por WhatsApp y te contestamos.',
    ask: 'Preguntar por WhatsApp', error: 'No pudimos abrir el pago. Inténtalo otra vez o escríbenos por WhatsApp.',
    message: 'Hola Patitas, me interesan estos artículos:',
  },
  photos: { title: 'Así se la pasan en Patitas', lead: 'Baños, cortes y visitas de nuestros clientes de cuatro patas.', cta: 'Ver todas las fotos', open: 'Ampliar', prev: 'Anterior', next: 'Siguiente', follow: 'Hay más en' },
  book: {
    title: 'Pide tu precio y reserva', lead: 'Cuéntanos de tu mascota y se abre WhatsApp con el mensaje listo para enviar.',
    sizes: ['Chico', 'Mediano', 'Grande'], coat: 'Tipo de pelo', coats: ['Corto', 'Largo', 'Rizado', 'Con nudos'], behavior: 'Comportamiento', behaviors: ['Tranquilo', 'Inquieto', 'Nervioso', 'No sé'],
    pet: 'Nombre de tu mascota', kind: 'Tipo de animal', kinds: ['Perro', 'Gato', 'Otro'], service: 'Servicio', date: 'Día que prefieres',
    home: 'Prefiero que vengan a mi casa', send: 'Abrir WhatsApp', call: 'O llama al', preview: 'Tu mensaje',
    msg: { hi: "Hola Patitas, quiero saber el precio y reservar.", pet: 'Mascota', kind: 'Animal', size: 'Tamaño', service: 'Servicio', date: 'Día', home: 'Me gustaría que vinieran a mi casa.' },
  },
  thanks: {
    title: '¡Gracias por tu pedido!', text: 'Stripe te manda la confirmación a tu correo. Te escribimos para acordar la entrega.',
    oxxo: 'Si elegiste OXXO, tu pedido queda confirmado cuando pagues la ficha en la tienda.', back: 'Volver al inicio',
  },
  capsule: { name: 'Cómo funciona Patitas', description: 'Video de 42 segundos: pasamos por tu perro o tú nos lo traes, le damos un buen baño, le cortamos el pelo y duerme tranquilo con nosotros en Ixtapa-Zihuatanejo.', sound: 'Escuchar con sonido', mute: 'Quitar sonido', play: 'Reproducir video', pause: 'Pausar video' },
  placeAlt: { bath: 'Ilustración de una tina elevada para bañar perros', grooming: 'Ilustración de una mesa de estética canina al aire libre', boarding: 'Ilustración de un patio cercado con palmeras' },
  map: 'Ver en Google Maps', others: 'Otros servicios', homeLabel: 'Inicio',
  footer: { place: 'Ixtapa-Zihuatanejo, Guerrero, México', contact: 'Contacto', social: 'Redes', pages: 'Páginas' },
  notFound: 'No encontramos esta página',
};

type Strings = typeof es;

const en: Strings = {
  tagline: 'Pet spa',
  nav: { services: 'Services and prices', shop: 'Shop', photos: 'Photos', book: 'Book' },
  skip: 'Skip to content', menu: 'Menu', close: 'Close', language: 'Language',
  meta: {
    home: ['Pet care and dog boarding in Ixtapa-Zihuatanejo | Patitas', 'Pet care in Ixtapa and Zihuatanejo, Mexico: dog boarding, baths and grooming for dogs and other animals. Book on WhatsApp.'],
    services: ['Animal care in Ixtapa-Zihuatanejo: services, prices | Patitas', 'Animal care in Ixtapa-Zihuatanejo, Mexico: boarding, baths and grooming. See what changes the price and ask for yours on WhatsApp.'],
    shop: ['Shop | Patitas', 'Handcrafted Mexican leashes and harnesses, made with a local workshop.'],
    photos: ['Pet photos from Ixtapa-Zihuatanejo | Patitas', 'Photos and videos of the pets who visit Patitas in Ixtapa-Zihuatanejo.'],
    thanks: ['Thank you | Patitas', 'Your Patitas order.'],
  },
  hero: {
    place: 'Pet care and dog boarding in Ixtapa-Zihuatanejo', title: 'Stay home, we come to you!',
    text: 'Baths, grooming and boarding for dogs and other pets in Ixtapa-Zihuatanejo.',
    book: 'Book on WhatsApp', prices: 'See prices',
    pick: 'Choose a service', pause: 'Pause', play: 'Play', more: 'More about this service',
  },
  prices: {
    heading: 'The price for your pet', title: 'Every pet has its own price', lead: 'We work it out for your dog instead of using a fixed list. This is what changes it:',
    factors: { size: ['Size', 'A large dog needs more time and space than a small one.'], behavior: ['Behavior', 'With a calm dog the work goes quickly. With a nervous one we go slowly and take breaks.'], coat: ['Type of coat', 'Long, curly or knotted hair takes more work than a short coat.'] },
    guide: 'Approximate prices, in Mexican pesos (MXN)', night: 'per night', service: 'Service', size: 'Size', s: 'Small', m: 'Medium', l: 'Large',
    note: 'These are ranges for dogs. We confirm the price for yours on WhatsApp.', ask: 'Get my price',
    other: 'Have a cat, a rabbit or another animal? Message us for a price.', short: 'Priced for your pet.', book: 'Book',
  },
  servicesPage: { title: 'Animal care in Ixtapa-Zihuatanejo: services and prices', lead: 'Boarding, baths and grooming for dogs and other pets.' },
  care: { title: 'We look after your pet in Ixtapa and Zihuatanejo', lead: 'Whether you live here or come on vacation, choose what your dog, cat or other pet needs.', faq: 'Frequently asked questions' },
  shop: {
    title: 'Leashes and harnesses made by hand', lead: 'Mexican craft pieces we choose together with a local workshop.',
    cta: 'Visit the shop', sample: 'Sample products and prices. The real pieces and their photos are coming soon.',
    drawing: 'Drawing, photo to come', option: 'Size', add: 'Add', added: 'Added to cart',
    pickup: 'Pick up your order in Ixtapa-Zihuatanejo. We agree on the day and time by WhatsApp.',
    delivery: 'We deliver in Ixtapa-Zihuatanejo.',
    pay: 'Secure payment with Stripe, in Mexican pesos.',
  },
  cart: {
    title: 'Your cart', open: 'Cart', empty: 'Your cart is empty.', emptyCta: 'See leashes and harnesses',
    total: 'Total', pay: 'Pay', paying: 'Opening payment…', less: 'Remove one', more: 'Add one', remove: 'Remove',
    closed: "Online payment isn't open yet. Send us your list on WhatsApp and we'll get back to you.",
    ask: 'Ask on WhatsApp', error: "We couldn't open the payment page. Try again or message us on WhatsApp.",
    message: "Hello Patitas, I'm interested in these items:",
  },
  photos: { title: 'A day at Patitas', lead: 'Baths, trims and visits from our four-legged clients.', cta: 'See all photos', open: 'Enlarge', prev: 'Previous', next: 'Next', follow: 'There are more on' },
  book: {
    title: 'Get your price and book', lead: 'Tell us about your pet and WhatsApp opens with the message ready to send.',
    sizes: ['Small', 'Medium', 'Large'], coat: 'Type of coat', coats: ['Short', 'Long', 'Curly', 'Knotted'], behavior: 'Behavior', behaviors: ['Calm', 'Lively', 'Nervous', 'Not sure'],
    pet: "Your pet's name", kind: 'Kind of animal', kinds: ['Dog', 'Cat', 'Other'], service: 'Service', date: 'Preferred day',
    home: "I'd like you to come to my home", send: 'Open WhatsApp', call: 'Or call', preview: 'Your message',
    msg: { hi: "Hello Patitas, I'd like to know the price and book.", pet: 'Pet', kind: 'Animal', size: 'Size', service: 'Service', date: 'Day', home: "I'd like you to come to my home." },
  },
  thanks: {
    title: 'Thank you for your order!', text: "Stripe will email your confirmation. We'll message you to arrange the handover.",
    oxxo: 'If you chose OXXO, your order is confirmed once you pay the voucher at the store.', back: 'Back to home',
  },
  capsule: { name: 'How Patitas works', description: 'A 42-second video: we pick up your dog or you bring it to us, then it gets a good bath, a haircut and a quiet night with us in Ixtapa-Zihuatanejo.', sound: 'Listen with sound', mute: 'Mute', play: 'Play video', pause: 'Pause video' },
  placeAlt: { bath: 'Illustration of a raised tub for bathing dogs', grooming: 'Illustration of an open-air dog grooming table', boarding: 'Illustration of a fenced yard with palms' },
  map: 'See on Google Maps', others: 'Other services', homeLabel: 'Home',
  footer: { place: 'Ixtapa-Zihuatanejo, Guerrero, Mexico', contact: 'Contact', social: 'Social', pages: 'Pages' },
  notFound: "We couldn't find this page",
};

const fr: Strings = {
  tagline: 'Spa pour animaux',
  nav: { services: 'Services et prix', shop: 'Boutique', photos: 'Photos', book: 'Réserver' },
  skip: 'Aller au contenu', menu: 'Menu', close: 'Fermer', language: 'Langue',
  meta: {
    home: ['Pension pour chien et animaux à Ixtapa-Zihuatanejo | Patitas', 'Pension pour chien, bain et toilettage à Ixtapa et Zihuatanejo, au Mexique. Nous prenons soin de votre animal pendant votre voyage. Réservez par WhatsApp.'],
    services: ['Soins pour animaux à Ixtapa-Zihuatanejo : prix | Patitas', 'Pension, bain et toilettage pour animaux à Ixtapa-Zihuatanejo. Voyez ce qui fait varier le prix et demandez le vôtre par WhatsApp.'],
    shop: ['Boutique | Patitas', 'Laisses et harnais artisanaux mexicains, faits avec un atelier local.'],
    photos: ['Photos d’animaux à Ixtapa-Zihuatanejo | Patitas', 'Photos et vidéos des animaux qui passent chez Patitas à Ixtapa-Zihuatanejo.'],
    thanks: ['Merci | Patitas', 'Votre commande chez Patitas.'],
  },
  hero: {
    place: 'Pension et soins pour animaux à Ixtapa-Zihuatanejo', title: 'Restez chez vous, on arrive !',
    text: 'Bain, toilettage et pension pour chiens et autres animaux de compagnie à Ixtapa-Zihuatanejo.',
    book: 'Réserver par WhatsApp', prices: 'Voir les prix',
    pick: 'Choisissez un service', pause: 'Pause', play: 'Lecture', more: 'En savoir plus sur ce service',
  },
  prices: {
    heading: 'Le prix pour votre animal', title: 'Chaque animal a son prix', lead: 'Nous le calculons pour votre chien, sans grille fixe. Voici ce qui le fait varier :',
    factors: { size: ['Taille', "Un grand chien demande plus de temps et d'espace qu'un petit."], behavior: ['Comportement', 'Avec un chien calme, on avance vite. Avec un chien nerveux, on va doucement et on fait des pauses.'], coat: ['Type de poil', "Un poil long, frisé ou avec des nœuds demande plus de travail qu'un poil court."] },
    guide: 'Prix approximatifs, en pesos mexicains (MXN)', night: 'par nuit', service: 'Service', size: 'Taille', s: 'Petit', m: 'Moyen', l: 'Grand',
    note: 'Ces fourchettes concernent les chiens. Nous confirmons le prix du vôtre par WhatsApp.', ask: 'Demander mon prix',
    other: 'Vous avez un chat, un lapin ou un autre animal ? Écrivez-nous pour connaître le prix.', short: 'Prix selon votre animal.', book: 'Réserver',
  },
  servicesPage: { title: 'Soins pour animaux à Ixtapa-Zihuatanejo : services et prix', lead: 'Pension, bain et toilettage pour chiens et autres animaux de compagnie.' },
  care: { title: 'Nous prenons soin de votre animal à Ixtapa et Zihuatanejo', lead: 'Que vous viviez ici ou veniez en vacances, choisissez ce qu’il faut à votre chien, votre chat ou un autre animal.', faq: 'Questions fréquentes' },
  shop: {
    title: 'Laisses et harnais faits à la main', lead: "Des pièces artisanales mexicaines que nous choisissons avec un atelier local.",
    cta: 'Voir la boutique', sample: 'Produits et prix donnés en exemple. Les vraies pièces et leurs photos arrivent bientôt.',
    drawing: 'Dessin, photo à venir', option: 'Taille', add: 'Ajouter', added: 'Ajouté au panier',
    pickup: 'Vous récupérez votre commande à Ixtapa-Zihuatanejo. On convient du jour et de l’heure par WhatsApp.',
    delivery: 'Nous livrons à Ixtapa-Zihuatanejo.',
    pay: 'Paiement sécurisé avec Stripe, en pesos mexicains.',
  },
  cart: {
    title: 'Votre panier', open: 'Panier', empty: 'Votre panier est vide.', emptyCta: 'Voir les laisses et harnais',
    total: 'Total', pay: 'Payer', paying: 'Ouverture du paiement…', less: 'En retirer un', more: 'En ajouter un', remove: 'Supprimer',
    closed: "Le paiement en ligne n'est pas encore ouvert. Envoyez-nous votre liste par WhatsApp et nous vous répondrons.",
    ask: 'Demander par WhatsApp', error: "Impossible d'ouvrir le paiement. Réessayez ou écrivez-nous par WhatsApp.",
    message: 'Bonjour Patitas, ces articles m’intéressent :',
  },
  photos: { title: 'Une journée chez Patitas', lead: 'Bains, coupes et visites de nos clients à quatre pattes.', cta: 'Voir toutes les photos', open: 'Agrandir', prev: 'Précédente', next: 'Suivante', follow: 'Il y en a plus sur' },
  book: {
    title: 'Demandez votre prix et réservez', lead: "Parlez-nous de votre animal et WhatsApp s'ouvre avec le message prêt à envoyer.",
    sizes: ['Petit', 'Moyen', 'Grand'], coat: 'Type de poil', coats: ['Court', 'Long', 'Frisé', 'Avec des nœuds'], behavior: 'Comportement', behaviors: ['Calme', 'Agité', 'Nerveux', 'Je ne sais pas'],
    pet: 'Nom de votre animal', kind: "Type d'animal", kinds: ['Chien', 'Chat', 'Autre'], service: 'Service', date: 'Jour souhaité',
    home: 'Je préfère que vous veniez chez moi', send: 'Ouvrir WhatsApp', call: 'Ou appelez le', preview: 'Votre message',
    msg: { hi: "Bonjour Patitas, je voudrais connaître le prix et réserver.", pet: 'Nom', kind: 'Animal', size: 'Taille', service: 'Service', date: 'Jour', home: "J'aimerais que vous veniez chez moi." },
  },
  thanks: {
    title: 'Merci pour votre commande !', text: 'Stripe vous envoie la confirmation par courriel. Nous vous écrirons pour convenir de la remise.',
    oxxo: 'Si vous avez choisi OXXO, votre commande est confirmée une fois le bon payé en magasin.', back: "Retour à l'accueil",
  },
  capsule: { name: 'Comment fonctionne Patitas', description: 'Vidéo de 42 secondes : nous passons chercher votre chien ou vous nous l’amenez, puis il a droit à un bon bain, à une coupe et à une nuit tranquille chez nous à Ixtapa-Zihuatanejo.', sound: 'Écouter avec le son', mute: 'Couper le son', play: 'Lire la vidéo', pause: 'Mettre la vidéo en pause' },
  placeAlt: { bath: 'Illustration d’un bac surélevé pour laver les chiens', grooming: 'Illustration d’une table de toilettage en plein air', boarding: 'Illustration d’une cour clôturée avec des palmiers' },
  map: 'Voir sur Google Maps', others: 'Autres services', homeLabel: 'Accueil',
  footer: { place: 'Ixtapa-Zihuatanejo, Guerrero, Mexique', contact: 'Contact', social: 'Réseaux', pages: 'Pages' },
  notFound: 'Page introuvable',
};

export const t: Record<Lang, Strings> = { es, en, fr };

export const money = (lang: Lang, pesos: number) =>
  `$${pesos.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-US')}`;

export const absolute = (path: string) => new URL(path, 'https://patitasixtapa.com').href;
export const servicePaths = (slug: Record<Lang, string>): Record<Lang, string> =>
  ({ es: `${routes.services.es}${slug.es}/`, en: `${routes.services.en}${slug.en}/`, fr: `${routes.services.fr}${slug.fr}/` });
