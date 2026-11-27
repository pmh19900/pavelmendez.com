/* ------------------------------------------------------------------
   GENERAL SETTINGS AND SHORT TEXTS
   Text in several languages: { en: "...", es: "...", de: "..." }.
------------------------------------------------------------------- */
window.SITE = {
  name: "Pavel Méndez",
  email: "pavelmendez90@gmail.com",

  // Extra contact links, shown on the contact page and in the footer.
  // Example: { label: "Instagram", url: "https://instagram.com/..." }
  links: [
    { label: "Instagram", url: "https://www.instagram.com/pavelmendez90/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/pavel-m%C3%A9ndez/" }
  ],

  languages: ["en", "es", "de"],
  defaultLanguage: "en",

  // Cover: the first screen of the home page. One object in an empty field.
  // The chip carries the name, so the name in the top bar is hidden on the cover.
  // Set image to "" to start directly with the works.
  cover: {
    image: "images/cover/chip-front.jpg",   // the object on pure white, with its shadow
    hideName: false                         // the name stays in the top bar for balance
  },

  portrait: "images/about/portrait.jpg",

  // Bio: a list of paragraphs per language.
  // Source: master bio draft v3, EN/ES/DE short (23/11/2026); "with honors" left out until confirmed.
  bio: {
    en: ["Pavel Méndez (Cienfuegos, 1990) is a Cuban media artist based in Cologne. His work explores immersive storytelling and expanded media through video, virtual reality and interactive installation. He trained at the Academy of Fine Arts Benny Moré in Cienfuegos and at the University of the Arts ISA in Havana, where he later taught in the New Media Chair. He has exhibited at the XI, XII and XIII Havana Biennials, the National Museum of Fine Arts of Cuba, Reinbeckhallen (Berlin), Loop Festival (New York) and Ars Electronica. His distinctions include the CEIBA Award at the Camagüey International Video Art Festival (FIVAC) and the National Curatorship Prize of Cuba. He coordinated the senseLAB exchange with Alanus University in Bonn and worked as a Research Associate at Videocity, a video art initiative in Basel. Supported by ifa's CrossCulture Programme and a full DAAD scholarship, he completed the Diplom II programme at the Academy of Media Arts Cologne (KHM). His Mixed Reality installation The Room of a Thousand Voices had its world premiere at DOK Leipzig (DOK Neuland) in 2026."],
    es: ["Pavel Méndez (Cienfuegos, 1990) es un artista de medios cubano radicado en Colonia. Su obra explora la narrativa inmersiva y los medios expandidos a través del video, la realidad virtual y la instalación interactiva. Se formó en la Academia Profesional de Arte Benny Moré de Cienfuegos y en la Universidad de las Artes (ISA) de La Habana, donde luego fue profesor de la Cátedra de Nuevos Medios. Ha expuesto en las ediciones XI, XII y XIII de la Bienal de La Habana, el Museo Nacional de Bellas Artes de Cuba, Reinbeckhallen (Berlín), Loop Festival (Nueva York) y Ars Electronica. Entre sus reconocimientos están el Premio CEIBA del Festival Internacional de Videoarte de Camagüey (FIVAC) y el Premio Nacional de Curaduría. Coordinó el intercambio senseLAB con la Universidad Alanus de Bonn y trabajó como investigador asociado de Videocity, una iniciativa de videoarte con sede en Basilea. Con el apoyo del Programa CrossCulture del ifa y una beca completa del DAAD, concluyó el Diplom II en la Academia de Artes Mediales de Colonia (KHM). Su instalación de Realidad Mixta The Room of a Thousand Voices tuvo su estreno mundial en DOK Leipzig (DOK Neuland) en 2026."],
    de: ["Pavel Méndez (Cienfuegos, 1990) ist ein kubanischer Medienkünstler und lebt in Köln. In seinen Arbeiten untersucht er immersives Erzählen und erweiterte Medien mit Video, Virtual Reality und interaktiver Installation. Er studierte an der Kunstakademie Benny Moré in Cienfuegos und an der Universität der Künste ISA in Havanna, wo er später am Lehrstuhl für Neue Medien unterrichtete. Seine Arbeiten wurden auf der XI., XII. und XIII. Biennale von Havanna, im Nationalmuseum der Schönen Künste Kubas, in den Reinbeckhallen (Berlin), beim Loop Festival (New York) und bei der Ars Electronica gezeigt. Er erhielt unter anderem den CEIBA-Preis des Internationalen Videokunstfestivals Camagüey (FIVAC) und den Nationalen Kuratorenpreis Kubas. Er koordinierte den senseLAB-Austausch mit der Alanus Hochschule bei Bonn und war Research Associate bei Videocity, einer Videokunst-Initiative in Basel. Mit Unterstützung des CrossCulture Programms des ifa und eines Vollstipendiums des DAAD schloss er das Diplom II an der Kunsthochschule für Medien Köln (KHM) ab. Seine Mixed-Reality-Installation The Room of a Thousand Voices hatte 2026 bei DOK Leipzig (DOK Neuland) Weltpremiere."]
  },

  // Legal pages. Leave a list empty and the page says it is still to be written.
  // Imprint: address from Pavel's invoice of 05.11.2026.
  imprint: {
    en: ["Information according to § 5 DDG (German Digital Services Act).", "Pavel Méndez Hernández", "Herwarthstr. 24, 50672 Köln, Germany", "Email: pavelmendez90@gmail.com", "Responsible for content: Pavel Méndez Hernández, address as above."],
    es: ["Información según el § 5 DDG (ley alemana de servicios digitales).", "Pavel Méndez Hernández", "Herwarthstr. 24, 50672 Köln, Alemania", "Correo: pavelmendez90@gmail.com", "Responsable del contenido: Pavel Méndez Hernández, dirección arriba indicada."],
    de: ["Angaben gemäß § 5 DDG.", "Pavel Méndez Hernández", "Herwarthstr. 24, 50672 Köln", "E-Mail: pavelmendez90@gmail.com", "Verantwortlich für den Inhalt: Pavel Méndez Hernández, Anschrift wie oben."]
  },
  privacy: {
    en: ["This website does not use cookies, analytics or tracking. Fonts are hosted with the site, so no request goes to Google Fonts.", "When you open the site, the hosting provider (GitHub Pages, GitHub Inc.) processes your IP address in server logs to deliver the pages and keep them secure (Art. 6(1)(f) GDPR). GitHub is certified under the EU-US Data Privacy Framework.", "Videos are embedded from YouTube (privacy-enhanced mode) and load only when you press “Play here”. YouTube (Google) then receives your IP address and may set cookies. The “Open” link takes you to YouTube directly.", "If you write by email, your message is used only to reply to you.", "You have the right to access, correct and delete your data, and to complain to a data protection authority. Contact: pavelmendez90@gmail.com"],
    es: ["Este sitio no usa cookies, analítica ni seguimiento. Las fuentes se alojan con el sitio, así que no se hace ninguna petición a Google Fonts.", "Al abrir el sitio, el proveedor de alojamiento (GitHub Pages, GitHub Inc.) procesa tu dirección IP en los registros del servidor para entregar las páginas y mantenerlas seguras (art. 6.1.f RGPD). GitHub está certificado bajo el Marco de Privacidad de Datos UE-EE. UU.", "Los videos se insertan desde YouTube (modo de privacidad mejorada) y solo se cargan al pulsar “Reproducir aquí”. Entonces YouTube (Google) recibe tu dirección IP y puede guardar cookies. El enlace “Abrir” lleva directamente a YouTube.", "Si escribes por correo, tu mensaje solo se usa para responderte.", "Tienes derecho a acceder, rectificar y suprimir tus datos, y a reclamar ante una autoridad de protección de datos. Contacto: pavelmendez90@gmail.com"],
    de: ["Diese Website verwendet keine Cookies, keine Analyse und kein Tracking. Die Schriften liegen auf dem eigenen Server; es gibt keine Anfrage an Google Fonts.", "Beim Aufruf verarbeitet der Hosting-Anbieter (GitHub Pages, GitHub Inc.) Ihre IP-Adresse in Server-Logs, um die Seiten auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). GitHub ist nach dem EU-US Data Privacy Framework zertifiziert.", "Videos sind über YouTube (erweiterter Datenschutzmodus) eingebunden und werden erst geladen, wenn Sie „Hier abspielen“ drücken. Dann erhält YouTube (Google) Ihre IP-Adresse und kann Cookies setzen. Der Link „Öffnen“ führt direkt zu YouTube.", "Wenn Sie per E-Mail schreiben, wird Ihre Nachricht nur zur Beantwortung verwendet.", "Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten sowie auf Beschwerde bei einer Datenschutzaufsichtsbehörde. Kontakt: pavelmendez90@gmail.com"]
  },

  // Words used by the site itself (menus, headings, buttons).
  ui: {
    works:      { en: "Work", es: "Obra", de: "Arbeiten" },
    about:      { en: "About", es: "Sobre mí", de: "Über mich" },
    contact:    { en: "Contact", es: "Contacto", de: "Kontakt" },
    statement:  { en: "Statement", es: "Declaración", de: "Statement" },
    setup:      { en: "Technical setup", es: "Montaje técnico", de: "Technischer Aufbau" },
    video:      { en: "Video", es: "Video", de: "Video" },
    skip:       { en: "Skip to content", es: "Ir al contenido", de: "Zum Inhalt springen" },
    play:       { en: "Play here", es: "Reproducir aquí", de: "Hier abspielen" },
    open:       { en: "Open", es: "Abrir", de: "Öffnen" },
    shown:      { en: "Shown at", es: "Exhibida en", de: "Gezeigt in" },
    downloads:  { en: "Downloads", es: "Descargas", de: "Downloads" },
    credits:    { en: "Credits", es: "Créditos", de: "Mitwirkende" },
    previous:   { en: "Previous", es: "Anterior", de: "Zurück" },
    next:       { en: "Next", es: "Siguiente", de: "Weiter" },
    bio:        { en: "Bio", es: "Bio", de: "Bio" },
    cv:         { en: "CV", es: "CV", de: "Lebenslauf" },
    writeTo:    { en: "For exhibitions, collaborations and press:", es: "Para exposiciones, colaboraciones y prensa:", de: "Für Ausstellungen, Kooperationen und Presse:" },
    imprint:    { en: "Imprint", es: "Aviso legal", de: "Impressum" },
    privacy:    { en: "Privacy", es: "Privacidad", de: "Datenschutz" },
    pending:    { en: "This page is still to be written.", es: "Esta página está por escribir.", de: "Diese Seite wird noch geschrieben." },
    imageToAdd: { en: "Image to add", es: "Imagen por añadir", de: "Bild fehlt noch" },
    notFound:   { en: "This page does not exist.", es: "Esta página no existe.", de: "Diese Seite gibt es nicht." }
  }
};
