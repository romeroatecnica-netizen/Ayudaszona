import type { TranslationBundle } from './types';

export const BUNDLE_ES: TranslationBundle = {
  seo: {
    title:
      'AyudasZona — Buscar ayudas y subvenciones por Comunidad Autónoma, provincia y perfil | Checklist documental',
    description:
      'Busca ayudas y subvenciones por comunidad autónoma, provincia y perfil (autónomos, pymes, vivienda, jóvenes y familias). Prepara el checklist de documentos y un resumen imprimible antes de ir a la sede electrónica.',
    ogTitle:
      'AyudasZona — Buscador Orientativo de Ayudas por Zona y Perfil, Checklist Documental y Resumen',
    ogDescription:
      'Filtra líneas orientativas por territorio y perfil, marca tus documentos necesarios, redacta un borrador sin datos sensibles e imprime tu resumen para la sede electrónica.',
    howToName: 'Cómo preparar una solicitud de ayuda antes de ir a la sede electrónica',
    howToSteps: [
      {
        name: 'Filtrar ayudas por Comunidad Autónoma, provincia y perfil',
        text: 'Selecciona tu ámbito autonómico, provincia y categoría (autónomos, pymes, vivienda, jóvenes o familias) para localizar líneas orientativas acordes.',
      },
      {
        name: 'Marcar el checklist documental y redactar el borrador no sensible',
        text: 'Verifica certificados, memorias, facturas proforma y declaraciones habituales y completa tu borrador sin introducir DNI/NIF, IBAN ni Cl@ve.',
      },
      {
        name: 'Generar resumen imprimible o compartir por enlace y WhatsApp',
        text: 'Imprime o guarda como PDF el documento resumen, expórtalo a JSON/CSV o compártelo mediante enlace #a= antes de revisar las bases en la sede oficial.',
      },
    ],
  },
  nav: {
    catalog: 'Buscador',
    checklist: 'Checklist',
    summary: 'Resumen',
    guide: 'Guía y FAQ',
    langLabel: 'Idioma',
  },
  hero: {
    kicker: 'Orientación ciudadana · 100 % en tu navegador · Sin registro ni datos sensibles',
    h1: 'Buscador orientativo de ayudas por zona y perfil, checklist documental y resumen de trámite',
    subtitle:
      'Filtra convocatorias orientativas por Comunidad Autónoma, provincia y perfil (autónomos, pymes, vivienda, rehabilitación, jóvenes y familias), organiza los documentos necesarios y prepara tu borrador antes de entrar a la sede electrónica oficial.',
    privacyNote:
      'Privacidad por diseño: no introduzcas DNI/NIF, IBAN, contraseñas ni Cl@ve. Todo se guarda localmente en tu dispositivo.',
    ctaPrimary: 'Explorar ayudas por zona',
    ctaSecondary: 'Ver documento resumen',
  },
  svgDiagram: {
    title: 'Flujo de preparación de solicitud en AyudasZona',
    desc: 'Esquema en tres pasos: Zona y Perfil, Checklist documental y borrador, y Resumen imprimible o enlace WhatsApp para acudir a la sede oficial.',
    step1Title: '1. Zona y Perfil',
    step1Sub: 'CC. AA., provincia y sector',
    step2Title: '2. Checklist y Borrador',
    step2Sub: 'Documentos y datos no sensibles',
    step3Title: '3. Resumen y Sede',
    step3Sub: 'PDF imprimible, JSON/CSV y WhatsApp',
    badgeNote: 'Sin backend · Guardado local en tu navegador',
  },
  filters: {
    sectionTitle: '1. Filtrar ayudas y subvenciones por territorio y perfil',
    territoryLabel: 'Comunidad Autónoma / Ámbito',
    provinceLabel: 'Provincia',
    allProvinces: 'Cualquier provincia',
    profileLabel: 'Perfil / Categoría',
    searchLabel: 'Palabra clave',
    searchPlaceholder: 'Ej.: cuota cero, ventanas, alquiler, TPV, placas...',
    resetFilters: 'Restablecer filtros',
    matchingCountSuffix: 'ayudas orientativas coincidentes',
    emptyTitle: 'No hay fichas que coincidan con esta combinación exacta',
    emptySubtitle:
      'Prueba a cambiar la provincia a "Cualquier provincia", ampliar la Comunidad Autónoma a "Todas / Estatal" o limpiar la búsqueda.',
    scopeLabels: {
      estatal: 'Ámbito estatal',
      autonomico: 'Ámbito autonómico',
      provincial: 'Ámbito provincial / local',
    },
    statusLabels: {
      periodic: 'Convocatoria periódica',
      check_portal: 'Revisar vigencia en sede',
    },
    selectGrantBtn: 'Preparar checklist',
    selectedGrantBtn: 'Seleccionada',
    officialSearchBtn: 'Consultar bases oficiales',
    amountLabel: 'Cuantía orientativa',
    deadlineLabel: 'Plazo habitual',
  },
  workspace: {
    sectionTitle: '2. Checklist documental y borrador de formulario',
    checklistTabTitle: 'Checklist de documentos necesarios',
    draftTabTitle: 'Borrador preparatorio (datos no sensibles)',
    progressLabel: 'Preparación documental',
    docsReadyLabel: 'documentos marcados',
    clearChecklist: 'Desmarcar checklist',
    requirementsTitle: 'Requisitos habituales y puntos clave',
    validityWarning:
      'Aviso de vigencia: confirma siempre si el plazo está abierto y revisa las bases reguladoras en la sede electrónica o BDNS antes de iniciar gastos.',
    docCategories: {
      certificado: 'Certificados de estar al corriente / situación',
      memoria: 'Memoria o presupuesto descriptivo',
      justificantes: 'Justificantes, facturas, escrituras o alta',
      declaraciones: 'Declaraciones responsables y anexos',
    },
    draftSecurityBanner:
      'Solo borrador orientativo: no introduzcas DNI/NIF, NIE, IBAN, contraseñas ni códigos Cl@ve. Esta información se guarda únicamente en tu navegador.',
    sensitiveWarningDetected:
      'Atención: el texto parece incluir un posible patrón de DNI/NIE o IBAN. Por seguridad, evita introducir identificadores personales o bancarios.',
    fields: {
      projectTitle: 'Título orientativo del proyecto o actuación',
      projectTitlePlaceholder: 'Ej.: Cambio de ventanas aislantes en vivienda habitual',
      municipalityProvince: 'Municipio / provincia de ejecución',
      municipalityProvincePlaceholder: 'Ej.: Sevilla (Sevilla)',
      estimatedAmount: 'Importe estimado de la actuación (€)',
      estimatedAmountPlaceholder: 'Ej.: 4800',
      targetDate: 'Fecha o plazo objetivo de presentación',
      notes: 'Notas de revisión (consultas con gestor, tasas, citas)',
      notesPlaceholder:
        'Ej.: Pedir certificado IAE actualizado y solicitar dos presupuestos comparativos antes del día 15.',
    },
    draftHintPrefix: 'Sugerencia para esta línea:',
    clearDraft: 'Limpiar borrador',
  },
  summary: {
    sectionTitle: '3. Documento resumen imprimible y exportación',
    subtitle:
      'Genera un dossier limpio para imprimir o guardar en PDF, compartir por WhatsApp mediante enlace sin backend (#a=...) o respaldar en JSON y CSV.',
    printBtn: 'Imprimir / Guardar PDF',
    copySummaryBtn: 'Copiar resumen',
    copiedFeedback: 'Resumen copiado',
    whatsappBtn: 'Compartir por WhatsApp',
    copyLinkBtn: 'Copiar enlace (#a=...)',
    linkCopiedFeedback: 'Enlace copiado',
    exportJsonBtn: 'Exportar JSON',
    importJsonBtn: 'Importar JSON',
    exportCsvBtn: 'Exportar CSV',
    importSuccess: 'Respaldo JSON importado correctamente.',
    importError: 'Archivo JSON no válido o incompatible.',
    docHeaderTitle: 'Dossier Preparatorio de Ayuda / Subvención (Uso Orientativo)',
    generatedLabel: 'Fecha de borrador',
    activeTerritoryLabel: 'Ámbito / CC. AA.',
    activeProvinceLabel: 'Provincia',
    activeProfileLabel: 'Perfil',
    selectedGrantLabel: 'Línea orientativa seleccionada',
    officialSourceLabel: 'Referencia de búsqueda oficial',
    checklistStatusLabel: 'Estado del checklist documental',
    checkedDocsHeading: 'Documentos marcados como listos',
    pendingDocsHeading: 'Documentos pendientes de recopilar',
    noneLabel: 'Ninguno por el momento',
    draftSectionHeading: 'Datos de borrador (sin información sensible)',
    whatsappIntro: 'Resumen orientativo de ayuda preparado con AyudasZona:',
  },
  ads: {
    reservedLabel: 'Espacio publicitario',
  },
  affiliation: {
    heading: 'Material práctico para organizar expedientes y trámites',
    subtitle:
      'Selección orientativa de carpetas, lectores de certificado digital, manuales y agendas para preparar convocatorias sin extravíos.',
    disclosure:
      'Aviso de afiliación: como afiliado de Amazon, los enlaces siguientes pueden generar una comisión sin coste adicional para ti.',
    items: [
      {
        title: 'Carpetas y archivadores de expediente',
        description:
          'Clasificadores por pestañas para separar presupuestos, facturas proforma, certificados y copias compulsadas.',
        cta: 'Ver archivadores en Amazon',
        searchQuery: 'carpetas archivadores documentos expediente separadores',
      },
      {
        title: 'Lectores de tarjetas DNIe y accesorios',
        description:
          'Lectores USB compatibles con DNI electrónico y certificados para firmar trámites en sedes electrónicas.',
        cta: 'Ver lectores DNIe en Amazon',
        searchQuery: 'lector tarjetas dnie usb certificado digital',
      },
      {
        title: 'Libros sobre ayudas, pymes y vivienda',
        description:
          'Guías prácticas de emprendimiento, gestión de pymes, fiscalidad de autónomos y reformas de eficiencia energética.',
        cta: 'Ver guías y libros en Amazon',
        searchQuery: 'libros emprendimiento gestion pymes autonomos reforma vivienda',
      },
      {
        title: 'Agendas y cuadernos de seguimiento',
        description:
          'Planificadores semanales para anotar ventanas de convocatoria, subsanaciones y plazos de justificación.',
        cta: 'Ver agendas en Amazon',
        searchQuery: 'agenda planificador seguimiento plazos oficina',
      },
    ],
  },
  editorial: {
    heading: 'Guía práctica: cómo preparar una solicitud de ayuda antes de ir a la sede electrónica',
    intro:
      'Buscar ayudas y subvenciones por Comunidad Autónoma, provincia y perfil requiere orden previo. Muchas convocatorias cierran por agotamiento de fondos o rechazan solicitudes por defectos formales evitables. Esta guía resume cómo organizar tu documentación antes de entrar al registro oficial.',
    sections: [
      {
        title: 'Cómo filtrar convocatorias por Comunidad Autónoma, provincia y perfil',
        body: 'En España conviven programas estatales (como Kit Digital o deducciones estatales), convocatorias gestionadas por cada Comunidad Autónoma (vivienda, Cuota Cero, comercio, contratación) y ayudas provinciales o de Grupos de Acción Local (diputaciones, cabildos y LEADER). Empieza filtrando por tu territorio fiscal o lugar de ejecución de la obra y cruza después tu perfil (autónomo, pyme, vivienda, joven o familia) para evitar perder tiempo en líneas incompatibles.',
      },
      {
        title: 'Qué documentos, certificados, memorias y facturas suelen exigirse',
        body: 'Casi cualquier expediente combina cuatro bloques: certificados administrativos (estar al corriente con Hacienda y Seguridad Social, empadronamiento o IAE), documentación técnica o memoria descriptiva (certificado de eficiencia energética, memoria de proyecto o plan de viabilidad), justificantes económicos (tres presupuestos comparativos cuando se supera el umbral de contrato menor, facturas y pagos bancarios trazables) y declaraciones responsables (regla de minimis y no doble financiación).',
      },
      {
        title: 'Por qué la presentación oficial exige identificación electrónica y revisión de bases',
        body: 'Ninguna herramienta orientativa puede sustituir a la sede electrónica del organismo convocante o a la Base de Datos Nacional de Subvenciones (BDNS). Para presentar formalmente la solicitud necesitarás Certificado Digital, DNIe o Cl@ve, además de comprobar la fecha exacta de apertura, si se permite haber iniciado el gasto antes de solicitar y los anexos vigentes publicados en el boletín oficial correspondiente (BOE, BOCM, DOGC, BOJA, DOGV, BOPV, etc.).',
      },
      {
        title: 'Cómo preparar tu borrador y compartirlo sin exponer datos sensibles',
        body: 'Antes de abrir la sede electrónica —donde las sesiones suelen caducar tras unos minutos de inactividad— conviene redactar el título del proyecto, el importe estimado sin IVA y las notas de revisión en un borrador local. En AyudasZona puedes marcar tu checklist, exportar un PDF imprimible o copiar un enlace (#a=...) y enviarlo por WhatsApp a tu socio o gestor sin guardar DNI, IBAN ni claves en servidores externos.',
      },
    ],
    faqHeading: 'Preguntas frecuentes sobre ayudas, checklist y privacidad',
    faqs: [
      {
        question: '¿AyudasZona tramita o presenta solicitudes oficiales ante las administraciones?',
        answer:
          'No. AyudasZona es una herramienta orientativa 100 % client-side para consultar líneas habituales por zona y perfil, organizar el checklist documental y preparar un borrador imprimible. La solicitud oficial debe presentarse siempre en la sede electrónica competente.',
      },
      {
        question: '¿Es seguro guardar mi borrador aquí? ¿Dónde se almacenan los datos?',
        answer:
          'Todos los filtros, marcas del checklist y campos de borrador se guardan exclusivamente en el almacenamiento local (localStorage) de tu navegador. No existe backend ni base de datos remota. Aun así, por buenas prácticas, nunca introduzcas DNI/NIF, IBAN, contraseñas ni Cl@ve.',
      },
      {
        question: '¿Cómo funciona el enlace compartido (#a=...) y el envío por WhatsApp?',
        answer:
          'Cuando pulsas "Copiar enlace" o "Compartir por WhatsApp", la aplicación codifica en el fragmento #a=... de la propia URL tus filtros activos, la ayuda seleccionada, los documentos marcados y el borrador no sensible. Quien abra ese enlace verá exactamente tu misma preparación en su navegador.',
      },
      {
        question: '¿Puedo empezar una obra o comprar equipos antes de pedir la subvención?',
        answer:
          'Depende estrictamente de cada convocatoria. En muchas ayudas a pymes, desarrollo rural (LEADER) o eficiencia energética se exige el "efecto incentivador" o acta de no inicio, lo que significa que no puedes contratar ni pagar antes de presentar la solicitud. Comprueba siempre este punto en las bases reguladoras.',
      },
      {
        question: '¿Por qué es importante pagar siempre mediante transferencia bancaria y no en efectivo?',
        answer:
          'La normativa de subvenciones en España exige justificar de forma fehaciente el pago efectivo de las facturas subvencionadas mediante extracto o justificante bancario nominativo. Los pagos en efectivo suelen quedar excluidos en la fase de justificación.',
      },
      {
        question: '¿Cómo puedo llevar esta preparación a una gestoría o imprimirla?',
        answer:
          'Utiliza el botón "Imprimir / Guardar PDF" del apartado Resumen para obtener una hoja limpia sin menús ni publicidad, o exporta el archivo JSON/CSV para conservar una copia de respaldo en tu ordenador.',
      },
    ],
    disclaimerTitle: 'Aviso legal y transparencia',
    disclaimerBody:
      'Herramienta orientativa 100 % client-side de consulta por zona y perfil, checklist documental y borrador preparatorio de ayudas y subvenciones. Fines exclusivamente informativos y educativos: no tramita ni presenta solicitudes oficiales ante administraciones públicas, no sustituye las bases reguladoras vigentes ni constituye asesoría jurídica o administrativa. No introduzcas DNI/NIF, IBAN, contraseñas, Cl@ve ni datos personales sensibles. Todo el filtrado, checklist, notas y enlaces compartidos se ejecutan en tu navegador sin backend ni llamadas a APIs de IA.',
  },
  footer: {
    brandNote:
      'AyudasZona · Herramienta orientativa 100 % client-side para preparar ayudas y subvenciones en España.',
    canonicalLabel: 'Versión canónica oficial:',
  },
};

export const BUNDLE_EN: TranslationBundle = {
  seo: {
    title:
      'AyudasZona — Spain Grants & Subsidies Guide by Region & Profile | Document Checklist',
    description:
      'Search indicative grants and subsidies in Spain by Autonomous Community, province, and profile (self-employed, SMEs, housing, youth, families). Prepare your document checklist and printable summary before visiting the official e-portal.',
    ogTitle:
      'AyudasZona — Spain Grants Finder by Region & Profile, Document Checklist & Summary',
    ogDescription:
      'Filter regional subsidies in Spain, track required documents locally, draft non-sensitive form notes, and print a clean summary for the official e-office.',
    howToName: 'How to prepare a grant application before visiting the official e-portal',
    howToSteps: [
      {
        name: 'Filter grants by Autonomous Community, province, and profile',
        text: 'Select your region, province, and category (self-employed, SMEs, housing, youth, or families) to find matching indicative programs.',
      },
      {
        name: 'Check off documents and fill out a non-sensitive draft',
        text: 'Track tax/social certificates, technical memos, quotes, and declarations without entering ID numbers, IBAN, or Cl@ve credentials.',
      },
      {
        name: 'Print the summary or share via URL hash and WhatsApp',
        text: 'Print or save your structured summary as PDF, export JSON/CSV, or share a #a= link before checking official rules on the government portal.',
      },
    ],
  },
  nav: {
    catalog: 'Finder',
    checklist: 'Checklist',
    summary: 'Summary',
    guide: 'Guide & FAQ',
    langLabel: 'Language',
  },
  hero: {
    kicker: 'Citizen guidance · 100% browser-side · No sign-up or sensitive data',
    h1: 'Indicative grants finder by region & profile, document checklist, and application summary',
    subtitle:
      'Filter indicative grant lines across Spain by Autonomous Community, province, and profile (self-employed, SMEs, housing renovation, youth, and families), organize required paperwork, and build a printable summary before opening the official e-portal.',
    privacyNote:
      'Privacy by design: never enter DNI/NIE/NIF, IBAN, passwords, or Cl@ve codes. Everything stays locally in your browser.',
    ctaPrimary: 'Browse grants by region',
    ctaSecondary: 'Go to summary sheet',
  },
  svgDiagram: {
    title: 'AyudasZona preparation workflow',
    desc: 'Three-step static diagram: Region & Profile filter, Document Checklist & non-sensitive draft, and Printable Summary & WhatsApp link.',
    step1Title: '1. Region & Profile',
    step1Sub: 'Community, province & category',
    step2Title: '2. Checklist & Draft',
    step2Sub: 'Documents & non-sensitive notes',
    step3Title: '3. Summary & Portal',
    step3Sub: 'Print PDF, JSON/CSV & WhatsApp',
    badgeNote: 'Zero backend · Saved locally in your browser',
  },
  filters: {
    sectionTitle: '1. Filter grants and subsidies by territory and profile',
    territoryLabel: 'Autonomous Community / Scope',
    provinceLabel: 'Province',
    allProvinces: 'Any province',
    profileLabel: 'Profile / Category',
    searchLabel: 'Keyword',
    searchPlaceholder: 'E.g.: solar, rent, flat rate, windows, POS...',
    resetFilters: 'Reset filters',
    matchingCountSuffix: 'matching indicative grants',
    emptyTitle: 'No indicative grant cards match this exact combination',
    emptySubtitle:
      'Try setting Province to "Any province", broadening the region to "All / National", or clearing the search term.',
    scopeLabels: {
      estatal: 'National scope',
      autonomico: 'Regional scope',
      provincial: 'Provincial / Local scope',
    },
    statusLabels: {
      periodic: 'Periodic call',
      check_portal: 'Verify status on portal',
    },
    selectGrantBtn: 'Prepare checklist',
    selectedGrantBtn: 'Selected',
    officialSearchBtn: 'Check official rules',
    amountLabel: 'Indicative amount',
    deadlineLabel: 'Typical window',
  },
  workspace: {
    sectionTitle: '2. Document checklist and non-sensitive form draft',
    checklistTabTitle: 'Required documents checklist',
    draftTabTitle: 'Preparatory draft (non-sensitive fields)',
    progressLabel: 'Document readiness',
    docsReadyLabel: 'documents checked',
    clearChecklist: 'Reset checklist',
    requirementsTitle: 'Typical requirements & key checks',
    validityWarning:
      'Validity reminder: always confirm whether the call is currently open and read the official regulatory bases on the government e-portal or BDNS before spending.',
    docCategories: {
      certificado: 'Compliance & status certificates',
      memoria: 'Technical memo or project description',
      justificantes: 'Quotes, invoices, deeds, or registration',
      declaraciones: 'Responsible declarations & annexes',
    },
    draftSecurityBanner:
      'Preparatory draft only: do NOT enter DNI/NIE, IBAN, passwords, or Cl@ve credentials. Data is stored strictly in your browser.',
    sensitiveWarningDetected:
      'Warning: your text resembles an ID number (DNI/NIE) or IBAN pattern. For your privacy, please avoid entering personal or banking identifiers.',
    fields: {
      projectTitle: 'Working title of your project or action',
      projectTitlePlaceholder: 'E.g.: Energy-efficient window replacement at primary home',
      municipalityProvince: 'Municipality / province of execution',
      municipalityProvincePlaceholder: 'E.g.: Seville (Seville)',
      estimatedAmount: 'Estimated action budget (€)',
      estimatedAmountPlaceholder: 'E.g.: 4800',
      targetDate: 'Target filing date / deadline',
      notes: 'Review notes (advisor questions, permits, quotes)',
      notesPlaceholder:
        'E.g.: Request updated tax census certificate and gather two comparative quotes before the 15th.',
    },
    draftHintPrefix: 'Tip for this grant:',
    clearDraft: 'Clear draft',
  },
  summary: {
    sectionTitle: '3. Printable summary document and export',
    subtitle:
      'Generate a clean sheet to print or save as PDF, share via WhatsApp using a serverless hash link (#a=...), or back up as JSON and CSV.',
    printBtn: 'Print / Save PDF',
    copySummaryBtn: 'Copy summary',
    copiedFeedback: 'Summary copied',
    whatsappBtn: 'Share via WhatsApp',
    copyLinkBtn: 'Copy share link (#a=...)',
    linkCopiedFeedback: 'Link copied',
    exportJsonBtn: 'Export JSON',
    importJsonBtn: 'Import JSON',
    exportCsvBtn: 'Export CSV',
    importSuccess: 'JSON backup imported successfully.',
    importError: 'Invalid or incompatible JSON file.',
    docHeaderTitle: 'Grant Application Preparation Summary (Indicative Use)',
    generatedLabel: 'Draft date',
    activeTerritoryLabel: 'Scope / Region',
    activeProvinceLabel: 'Province',
    activeProfileLabel: 'Profile',
    selectedGrantLabel: 'Selected indicative program',
    officialSourceLabel: 'Official lookup reference',
    checklistStatusLabel: 'Document checklist status',
    checkedDocsHeading: 'Documents marked as ready',
    pendingDocsHeading: 'Pending documents to gather',
    noneLabel: 'None yet',
    draftSectionHeading: 'Draft notes (non-sensitive information)',
    whatsappIntro: 'Indicative grant preparation summary from AyudasZona:',
  },
  ads: {
    reservedLabel: 'Advertisement space',
  },
  affiliation: {
    heading: 'Practical supplies for organizing grant files & e-filing',
    subtitle:
      'Curated folders, electronic ID card readers, handbooks, and deadline planners to keep paperwork in order.',
    disclosure:
      'Affiliate disclosure: as an Amazon Associate, the links below may earn a small commission at no extra cost to you.',
    items: [
      {
        title: 'Document folders & file organizers',
        description:
          'Tabbed expanding folders to keep proforma quotes, certificates, and payment receipts separated.',
        cta: 'Browse folders on Amazon',
        searchQuery: 'carpetas archivadores documentos expediente separadores',
      },
      {
        title: 'DNIe smartcard readers & desk tools',
        description:
          'USB smartcard readers compatible with Spanish e-ID (DNIe) for signing on government portals.',
        cta: 'Browse card readers on Amazon',
        searchQuery: 'lector tarjetas dnie usb certificado digital',
      },
      {
        title: 'Books on grants, SMEs & home upgrades',
        description:
          'Practical Spanish guides on entrepreneurship, SME management, freelancer taxes, and home renovation.',
        cta: 'Browse books on Amazon',
        searchQuery: 'libros emprendimiento gestion pymes autonomos reforma vivienda',
      },
      {
        title: 'Deadline planners & notebooks',
        description:
          'Structured planners to track call opening dates, amendment windows, and justification milestones.',
        cta: 'Browse planners on Amazon',
        searchQuery: 'agenda planificador seguimiento plazos oficina',
      },
    ],
  },
  editorial: {
    heading: 'Practical guide: preparing a grant application before visiting the official e-portal',
    intro:
      'Searching for grants and subsidies by Autonomous Community, province, and profile in Spain requires advance preparation. Many calls close once funds run out or reject filings over avoidable formal errors. Follow this workflow before signing in to the government portal.',
    sections: [
      {
        title: 'Filtering calls by Autonomous Community, province, and profile',
        body: 'Spain combines national programs, regional subsidies run by each Autonomous Community, and provincial or LEADER rural grants. Always filter first by the region where you are fiscally registered or where the work takes place, then narrow by your profile (self-employed, SME, housing, youth, or family).',
      },
      {
        title: 'Common documents: certificates, memos, quotes, and declarations',
        body: 'Most files require four document blocks: compliance certificates (tax agency, Social Security, municipal registration), a technical memo or energy certificate, financial proof (comparative proforma quotes, invoices, and bank transfers—never cash), and responsible declarations such as de minimis.',
      },
      {
        title: 'Why official filing requires digital ID and checking current rules',
        body: 'An indicative guide never replaces the official e-portal or the National Subsidies Database (BDNS). Submitting an application requires a valid Digital Certificate, DNIe, or Cl@ve, and checking whether expenses can start before filing.',
      },
      {
        title: 'Using a local draft and sharing via #a= link without sensitive data',
        body: 'Government portals frequently time out after short inactivity. Preparing your project title, estimated pre-tax budget, and checklist in AyudasZona lets you print a clean PDF or send a serverless WhatsApp link to your partner or advisor without storing any DNI or IBAN.',
      },
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        question: 'Does AyudasZona submit official grant applications to the government?',
        answer:
          'No. It is a 100% client-side guidance and preparation tool. Official applications must always be filed directly on the relevant administration’s electronic portal.',
      },
      {
        question: 'Where are my checklist and draft notes stored?',
        answer:
          'Everything is saved strictly in your browser’s localStorage. There is no server or database. Even so, never enter DNI/NIE, IBAN, passwords, or Cl@ve codes.',
      },
      {
        question: 'How do the shareable link (#a=...) and WhatsApp button work?',
        answer:
          'Active filters, selected grant, checked documents, and non-sensitive draft fields are encoded directly into the URL hash (#a=...) on your device so anyone opening it sees the same preparation.',
      },
      {
        question: 'Can I start renovations or buy equipment before applying?',
        answer:
          'Check each call’s regulatory bases carefully. Many SME, rural LEADER, and energy grants require an incentive effect or non-commencement inspection before spending.',
      },
      {
        question: 'Why must invoices be paid by bank transfer instead of cash?',
        answer:
          'Spanish subsidy audits require traceable bank payment proof linking the beneficiary and supplier. Cash payments are normally disallowed.',
      },
      {
        question: 'How do I print or back up my preparation?',
        answer:
          'Use "Print / Save PDF" in Section 3 for a clean A4 printout without menus or ads, or export JSON/CSV files for your records.',
      },
    ],
    disclaimerTitle: 'Transparency & legal notice',
    disclaimerBody:
      '100% client-side indicative guidance tool for regional & profile lookup, document checklists, and preparatory drafts. For informational and educational purposes only: it does not file official applications with public administrations, does not replace current regulatory bases, and does not constitute legal or administrative advice. Do not enter DNI/NIF, IBAN, passwords, Cl@ve, or sensitive personal data. All filtering, checklists, notes, and shared links run locally in your browser with no backend or AI API calls.',
  },
  footer: {
    brandNote:
      'AyudasZona · 100% client-side guidance tool to prepare grant and subsidy files in Spain.',
    canonicalLabel: 'Official canonical URL:',
  },
};
