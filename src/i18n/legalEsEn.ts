import type { LegalContentBundle } from './legalTypes';

export const LEGAL_ES: LegalContentBundle = {
  backToTool: 'Volver al buscador AyudasZona',
  footerLinks: {
    about: 'Sobre nosotros',
    legal: 'Aviso Legal',
    privacy: 'Política de Privacidad',
    cookies: 'Política de Cookies',
    contact: 'Contacto',
    cookieSettings: 'Configurar cookies',
  },
  consentBanner: {
    title: 'Privacidad y configuración de cookies (RGPD / TCF v2.2)',
    description:
      'En AyudasZona (bastelar.com) utilizamos almacenamiento local técnico para guardar tu checklist y borrador en tu navegador, y cookies publicitarias de Google AdSense para financiar gratuitamente esta guía. Puedes aceptar, rechazar los anuncios personalizados o configurar tus preferencias.',
    tcfNote:
      'Compatible con el marco de transparencia y consentimiento IAB TCF v2.2 y Google Consent Mode v2 para usuarios de España y el Espacio Económico Europeo.',
    acceptAll: 'Aceptar todo',
    rejectNonEssential: 'Rechazar no esenciales',
    configure: 'Configurar',
    savePreferences: 'Guardar preferencias',
    essentialLabel: 'Almacenamiento técnico necesario (siempre activo)',
    essentialDesc:
      'Guarda localmente en tu navegador el idioma seleccionado, los filtros, el checklist documental y tu borrador no sensible.',
    adsLabel: 'Publicidad personalizada y medición (Google AdSense / DoubleClick)',
    adsDesc:
      'Permite a Google y sus socios utilizar cookies para mostrar anuncios relevantes según visitas previas y medir su rendimiento.',
    privacyLink: 'Política de Privacidad',
    cookiesLink: 'Política de Cookies',
  },
  about: {
    title: 'Sobre nosotros — Bastelar y AyudasZona',
    subtitle:
      'Información editorial, propósito práctico y metodología de verificación de contenidos en bastelar.com/es/ayudaszona/.',
    paragraphs: [
      'AyudasZona (bastelar.com/es/ayudaszona/) forma parte del proyecto editorial y de herramientas útiles bastelar.com, un espacio independiente desarrollado desde España para simplificar trámites cotidianos mediante utilidades web rápidas, claras y gratuitas que funcionan íntegramente en el navegador del usuario.',
      'Nuestro propósito es estrictamente educativo y práctico: ayudar a personas autónomas, pequeñas empresas, familias, jóvenes e inquilinos a identificar qué líneas habituales de ayudas o subvenciones corresponden a su Comunidad Autónoma y perfil, organizar con antelación los certificados, memorias y facturas exigidos, y llevar un resumen ordenado antes de acceder a la sede electrónica oficial.',
      'El contenido y las fichas orientativas son redactados y revisados periódicamente por el equipo editorial y de desarrollo web de Bastelar en Madrid, contrastando las estructuras documentales de la Base de Datos Nacional de Subvenciones (BDNS), el BOE, boletines autonómicos y portales de energía, comercio y vivienda. AyudasZona es un proyecto independiente sin vínculo ni representación institucional de administraciones públicas.',
    ],
    methodologyHeading: 'Criterios de selección y actualización',
    methodologyPoints: [
      'Priorizamos líneas recurrentes de alto impacto ciudadano (autónomos, digitalización de pymes, rehabilitación energética, alquiler joven, contratación y movilidad).',
      'Enlazamos directamente a búsquedas y portales oficiales (BDNS, Acelera Pyme, IDAE y sedes autonómicas) para comprobar siempre las bases reguladoras vigentes.',
      'Diseñamos la herramienta bajo principio de privacidad por defecto: ningún dato del borrador se envía a servidores propios ni se solicitan DNI, IBAN o Cl@ve.',
    ],
  },
  privacy: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: diciembre de 2026',
    intro:
      'En AyudasZona (https://bastelar.com/es/ayudaszona/), perteneciente a bastelar.com, respetamos tu privacidad y cumplimos con el Reglamento General de Protección de Datos (RGPD - Reglamento UE 2016/679) y la Ley Orgánica 3/2018 (LOPDGDD).',
    adsenseHeading: 'Cláusula específica de publicidad y Google AdSense (cookie de DoubleClick)',
    adsenseParagraphs: [
      'Este sitio web utiliza Google AdSense, un servicio de publicidad proporcionado por Google Ireland Limited / Google LLC. Proveedores terceros, incluido Google, utilizan cookies (como la cookie de DoubleClick / DART) para mostrar anuncios basados en las visitas anteriores del usuario a este sitio web o a otros sitios web de Internet.',
      'El uso de cookies publicitarias permite a Google y a sus socios mostrar anuncios a los usuarios en función de las visitas realizadas a https://bastelar.com/es/ayudaszona/ y a otras páginas de la red. Dichas cookies se rigen por las preferencias otorgadas en nuestro gestor de consentimiento (RGPD / TCF v2.2).',
      'Los usuarios pueden inhabilitar en cualquier momento la publicidad personalizada accediendo a la Configuración de anuncios de Google, así como gestionar las cookies de proveedores terceros adheridos en aboutads.info:',
    ],
    adSettingsLabel: 'Inhabilitar publicidad personalizada en Google (adssettings.google.com)',
    aboutAdsLabel: 'Gestionar preferencias de publicidad de terceros (aboutads.info)',
    localStorageHeading: 'Almacenamiento local (localStorage) y ausencia de datos sensibles',
    localStorageBody:
      'AyudasZona funciona 100 % en el lado del cliente (client-side). Los filtros seleccionados, las casillas marcadas en el checklist documental y los textos del borrador preparatorio se guardan exclusivamente en el almacenamiento local (localStorage) de tu navegador o en el fragmento #a= de la URL cuando decides compartirlo. No disponemos de base de datos de usuarios ni recopilamos DNI/NIF, cuentas bancarias (IBAN) ni credenciales Cl@ve.',
    rightsHeading: 'Derechos del interesado y contacto de privacidad',
    rightsBody:
      'Si nos escribes por correo electrónico para realizar consultas o sugerencias, trataremos tu dirección únicamente para responder a tu mensaje. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a contacto@bastelar.com.',
  },
  cookies: {
    title: 'Política de Cookies',
    updated: 'Última actualización: diciembre de 2026',
    intro:
      'De acuerdo con el artículo 22.2 de la Ley 34/2002 (LSSI-CE) y las directrices del RGPD / marco IAB TCF v2.2, te informamos con transparencia sobre las tecnologías de almacenamiento local y cookies utilizadas en https://bastelar.com/es/ayudaszona/.',
    reopenConsentBtn: 'Cambiar o revocar consentimiento de cookies',
    tableHeaders: {
      name: 'Nombre / Identificador',
      provider: 'Proveedor',
      purpose: 'Finalidad',
      duration: 'Duración',
      type: 'Categoría',
    },
    rows: [
      {
        name: 'ayudaszona_state_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Guardar filtros de zona/perfil, checklist documental y borrador local sin enviar datos al servidor.',
        duration: 'Persistente hasta borrado manual',
        type: 'Técnica necesaria',
      },
      {
        name: 'ayudaszona_lang_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Recordar el idioma elegido entre los 7 idiomas soportados.',
        duration: 'Persistente hasta borrado manual',
        type: 'Técnica necesaria',
      },
      {
        name: 'ayudaszona_consent_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Almacenar la decisión de consentimiento RGPD / TCF del usuario.',
        duration: '12 meses (o hasta modificación)',
        type: 'Técnica necesaria',
      },
      {
        name: '__gads / __gpi / IDE / NID (DoubleClick)',
        provider: 'Google AdSense / Google LLC',
        purpose: 'Mostrar anuncios automáticos, limitar frecuencia, combatir fraude y personalizar anuncios según consentimiento.',
        duration: 'Entre 6 y 24 meses según cookie',
        type: 'Publicitaria (sujeta a consentimiento)',
      },
    ],
    browserNote:
      'Además de nuestro panel de configuración, puedes bloquear o eliminar las cookies desde los ajustes de tu navegador (Chrome, Firefox, Safari, Edge) o inhabilitar la publicidad personalizada en adssettings.google.com.',
  },
  legal: {
    title: 'Aviso Legal e Identidad del Responsable',
    updated: 'Última actualización: diciembre de 2026',
    identityHeading: 'Datos identificativos (Art. 10 LSSI-CE)',
    identityRows: [
      { label: 'Nombre del proyecto / Sitio web', value: 'AyudasZona — Red editorial Bastelar (bastelar.com)' },
      { label: 'Dominio oficial', value: 'https://bastelar.com/es/ayudaszona/' },
      { label: 'Titular / Responsable', value: 'Equipo Editorial y Desarrollo Bastelar (Titular particular de actividad informativa web)' },
      { label: 'Domicilio / Ubicación', value: 'Madrid, España (datos completos para notificaciones legales disponibles previa solicitud por correo)' },
      { label: 'Correo electrónico de contacto', value: 'contacto@bastelar.com' },
      { label: 'Finalidad del servicio', value: 'Información orientativa ciudadana, checklists documentales y preparación de borradores sin trámite oficial' },
    ],
    termsHeading: 'Condiciones de uso y exención de responsabilidad',
    termsParagraphs: [
      'El acceso y uso de https://bastelar.com/es/ayudaszona/ es gratuito y atribuye la condición de usuario. Toda la información sobre ayudas, cuantías orientativas, plazos y documentos tiene carácter meramente informativo y educativo.',
      'AyudasZona no pertenece a ninguna administración pública, no realiza presentaciones oficiales ante registros electrónicos y no sustituye las bases reguladoras publicadas en el BOE, BDNS o diarios oficiales autonómicos, ni constituye asesoramiento jurídico, fiscal o administrativo.',
      'El sitio incluye enlaces externos únicamente hacia sedes electrónicas y portales informativos oficiales para facilitar al usuario la verificación de convocatorias vigentes.',
    ],
  },
  contact: {
    title: 'Contacto — AyudasZona (bastelar.com)',
    subtitle:
      '¿Has detectado un enlace oficial desactualizado, quieres sugerir una convocatoria autonómica o necesitas ejercer tus derechos de privacidad?',
    topicsHeading: 'Para qué puedes escribirnos',
    topicsList: [
      'Soporte técnico sobre el funcionamiento del checklist, la impresión PDF o los enlaces compartidos.',
      'Sugerencias de nuevas líneas de ayudas por Comunidad Autónoma o corrección de requisitos orientativos.',
      'Consultas legales, retirada de contenidos o ejercicio de derechos RGPD (acceso, rectificación o supresión).',
    ],
    directEmailLabel: 'Correo electrónico directo del dominio:',
    formHeading: 'Formulario rápido de contacto',
    topicField: 'Motivo de la consulta',
    topics: [
      'Soporte técnico de la herramienta',
      'Sugerencia o actualización de ayuda/subvención',
      'Derechos de privacidad / RGPD',
      'Consulta general sobre bastelar.com',
    ],
    nameField: 'Nombre o alias',
    namePlaceholder: 'Ej.: Marta García',
    emailField: 'Tu correo de respuesta',
    emailPlaceholder: 'Ej.: tu-correo@ejemplo.com',
    messageField: 'Mensaje',
    messagePlaceholder: 'Describe tu consulta o la convocatoria que deseas revisar (no incluyas DNI ni datos bancarios).',
    sendMailtoBtn: 'Abrir en mi gestor de correo (mailto)',
    copyMessageBtn: 'Copiar texto del mensaje',
    copiedNotice: 'Mensaje copiado al portapapeles',
    formNote:
      'Al ser una web estática 100 % sin backend, este formulario prepara el mensaje listo para enviarlo a contacto@bastelar.com desde tu aplicación de correo.',
  },
};

export const LEGAL_EN: LegalContentBundle = {
  backToTool: 'Back to AyudasZona finder',
  footerLinks: {
    about: 'About Us',
    legal: 'Legal Notice',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    contact: 'Contact',
    cookieSettings: 'Cookie settings',
  },
  consentBanner: {
    title: 'Privacy & Cookie Preferences (GDPR / IAB TCF v2.2)',
    description:
      'AyudasZona (bastelar.com) uses essential local browser storage for your checklist and draft, and Google AdSense advertising cookies to keep this guide free. You can accept, reject non-essential cookies, or customize your preferences.',
    tcfNote:
      'Compatible with the IAB Europe Transparency & Consent Framework (TCF v2.2) and Google Consent Mode v2 for visitors in Spain and the EEA.',
    acceptAll: 'Accept all',
    rejectNonEssential: 'Reject non-essential',
    configure: 'Customize',
    savePreferences: 'Save preferences',
    essentialLabel: 'Strictly necessary local storage (always active)',
    essentialDesc:
      'Stores your chosen language, regional filters, document checklist, and non-sensitive draft locally in your browser.',
    adsLabel: 'Personalized advertising & measurement (Google AdSense / DoubleClick)',
    adsDesc:
      'Allows Google and its partners to use cookies to serve relevant ads based on prior visits and measure performance.',
    privacyLink: 'Privacy Policy',
    cookiesLink: 'Cookie Policy',
  },
  about: {
    title: 'About Us — Bastelar & AyudasZona',
    subtitle:
      'Editorial mission, practical purpose, and content verification methodology behind bastelar.com/es/ayudaszona/.',
    paragraphs: [
      'AyudasZona (bastelar.com/es/ayudaszona/) is part of the bastelar.com editorial utilities project, an independent initiative built in Spain to simplify everyday administrative and practical workflows through fast, transparent, 100% browser-based tools.',
      'Our purpose is strictly educational and practical: helping freelancers, small businesses, families, young adults, and tenants identify indicative grant schemes by Autonomous Community and profile, prepare required certificates and quotes ahead of time, and print a structured checklist before logging in to official e-portals.',
      'All guides and indicative grant cards are authored and periodically reviewed by the Bastelar web engineering and editorial team in Madrid, cross-referencing documentary structures from Spain’s National Subsidies Database (BDNS), BOE, regional official gazettes, and public energy/housing portals. AyudasZona is completely independent and has no institutional affiliation with public administrations.',
    ],
    methodologyHeading: 'Content selection & verification standards',
    methodologyPoints: [
      'We focus on recurring, high-impact public programs (self-employed rebates, SME digitalization, home energy upgrades, youth rent, hiring, and clean mobility).',
      'Every card links to official portals or searches (BDNS, Acelera Pyme, IDAE, regional ministries) so users always verify active regulatory rules.',
      'Built on privacy by design: no draft data leaves your browser and we never ask for ID numbers (DNI/NIE), IBAN, or Cl@ve credentials.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    intro:
      'At AyudasZona (https://bastelar.com/es/ayudaszona/), operated under bastelar.com, we respect your privacy and comply with the EU General Data Protection Regulation (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).',
    adsenseHeading: 'Specific Google AdSense & DoubleClick Cookie Clause',
    adsenseParagraphs: [
      'This website uses Google AdSense, an advertising service provided by Google Ireland Limited / Google LLC. Third-party vendors, including Google, use cookies (such as the DoubleClick / DART cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet.',
      'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to https://bastelar.com/es/ayudaszona/ and/or other sites on the Internet, subject to the consent preferences selected in our GDPR / TCF v2.2 banner.',
      'Users may opt out of personalized advertising at any time by visiting Google Ads Settings, or manage third-party vendor cookies via aboutads.info:',
    ],
    adSettingsLabel: 'Opt out of personalized ads on Google (adssettings.google.com)',
    aboutAdsLabel: 'Manage third-party ad preferences (aboutads.info)',
    localStorageHeading: 'Local browser storage (localStorage) & zero sensitive data',
    localStorageBody:
      'AyudasZona runs 100% client-side. Your active filters, checked documents, and non-sensitive draft notes are stored exclusively in your browser’s localStorage or inside the #a= URL hash when you choose to share it. We do not operate a user database and never request DNI/NIE, IBAN, or Cl@ve credentials.',
    rightsHeading: 'Data subject rights & privacy contact',
    rightsBody:
      'If you email us with inquiries or corrections, your email address is used solely to reply. You may exercise your GDPR rights of access, rectification, erasure, objection, restriction, and portability by writing to contacto@bastelar.com.',
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Last updated: December 2026',
    intro:
      'Pursuant to Article 22.2 of Spain’s Law 34/2002 (LSSI-CE) and GDPR / IAB TCF v2.2 guidelines, below is full detail on the local storage items and cookies used on https://bastelar.com/es/ayudaszona/.',
    reopenConsentBtn: 'Change or withdraw cookie consent',
    tableHeaders: {
      name: 'Name / Identifier',
      provider: 'Provider',
      purpose: 'Purpose',
      duration: 'Duration',
      type: 'Category',
    },
    rows: [
      {
        name: 'ayudaszona_state_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Saves regional/profile filters, checklist marks, and non-sensitive draft locally.',
        duration: 'Persistent until cleared',
        type: 'Strictly necessary',
      },
      {
        name: 'ayudaszona_lang_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Remembers the chosen interface language across the 7 supported languages.',
        duration: 'Persistent until cleared',
        type: 'Strictly necessary',
      },
      {
        name: 'ayudaszona_consent_v1',
        provider: 'bastelar.com/es/ayudaszona/ (localStorage)',
        purpose: 'Records your GDPR / TCF consent preference.',
        duration: '12 months (or until updated)',
        type: 'Strictly necessary',
      },
      {
        name: '__gads / __gpi / IDE / NID (DoubleClick)',
        provider: 'Google AdSense / Google LLC',
        purpose: 'Serves Auto Ads, caps frequency, prevents fraud, and personalizes ads when consented.',
        duration: '6 to 24 months depending on cookie',
        type: 'Advertising (consent-based)',
      },
    ],
    browserNote:
      'You can also block or delete cookies via your browser settings or opt out of personalized advertising at adssettings.google.com.',
  },
  legal: {
    title: 'Legal Notice & Operator Identity',
    updated: 'Last updated: December 2026',
    identityHeading: 'Identifying Information (Art. 10 LSSI-CE, Spain)',
    identityRows: [
      { label: 'Project / Website', value: 'AyudasZona — Bastelar Editorial Network (bastelar.com)' },
      { label: 'Official Domain', value: 'https://bastelar.com/es/ayudaszona/' },
      { label: 'Operator / Publisher', value: 'Bastelar Editorial & Web Engineering Team (Independent non-commercial informative portal)' },
      { label: 'Location', value: 'Madrid, Spain (full legal notification details available upon verified email request)' },
      { label: 'Contact Email', value: 'contacto@bastelar.com' },
      { label: 'Purpose', value: 'Citizen orientation, document checklists, and non-official draft preparation' },
    ],
    termsHeading: 'Terms of Use & Liability Disclaimer',
    termsParagraphs: [
      'Access to https://bastelar.com/es/ayudaszona/ is free of charge. All grant amounts, deadlines, and document lists are strictly indicative and provided for informational and educational purposes.',
      'AyudasZona is not affiliated with any public administration, does not submit official applications, and does not replace official regulatory texts published in BOE, BDNS, or regional gazettes.',
      'This site includes external links solely to official e-portals and public subsidy databases so users can verify active regulatory rules.',
    ],
  },
  contact: {
    title: 'Contact — AyudasZona (bastelar.com)',
    subtitle:
      'Found an outdated official link, want to suggest a regional grant line, or need to exercise your privacy rights?',
    topicsHeading: 'How we can help',
    topicsList: [
      'Technical support regarding the checklist, PDF printing, or #a= share links.',
      'Suggestions for new regional subsidies or corrections to indicative document requirements.',
      'Legal inquiries, content removal requests, or GDPR privacy rights.',
    ],
    directEmailLabel: 'Official domain contact email:',
    formHeading: 'Quick contact form',
    topicField: 'Subject / Inquiry type',
    topics: [
      'Tool technical support',
      'Grant suggestion or correction',
      'Privacy / GDPR rights request',
      'General bastelar.com inquiry',
    ],
    nameField: 'Name or alias',
    namePlaceholder: 'E.g.: Alex Martin',
    emailField: 'Your reply email',
    emailPlaceholder: 'E.g.: you@example.com',
    messageField: 'Message',
    messagePlaceholder: 'Describe your question or grant update (do not include ID numbers or bank accounts).',
    sendMailtoBtn: 'Open in email client (mailto)',
    copyMessageBtn: 'Copy message text',
    copiedNotice: 'Message copied to clipboard',
    formNote:
      'Because AyudasZona is 100% static without a backend, this form formats your message ready to send to contacto@bastelar.com via your email app.',
  },
};
