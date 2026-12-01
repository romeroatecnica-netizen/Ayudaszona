import type { TranslationBundle } from './types';

export const BUNDLE_RO: TranslationBundle = {
  seo: {
    title:
      'AyudasZona — Căutare orientativă de subvenții în Spania pe regiune și profil | Checklist documente',
    description:
      'Filtrează subvenții și ajutoare în Spania după Comunitate Autonomă, provincie și profil (PFA, IMM, locuință, tineri, familii), pregătește lista de documente și imprimă rezumatul.',
    ogTitle: 'AyudasZona — Ghid orientativ de subvenții în Spania și checklist documente',
    ogDescription:
      'Filtrează programele pe regiuni, bifează documentele necesare în browser și imprimă dosarul pregătitor fără date sensibile.',
    howToName: 'Cum să pregătești dosarul pentru o subvenție înainte de portalul oficial',
    howToSteps: [
      {
        name: 'Filtrează după Comunitate Autonomă, provincie și profil',
        text: 'Selectează regiunea, provincia și profilul tău (PFA, IMM, locuință, tineri sau familii).',
      },
      {
        name: 'Bifează documentele și completează ciorna fără date sensibile',
        text: 'Verifică certificatele, memoriile, ofertele și declarațiile fără a introduce DNI/NIE, IBAN sau Cl@ve.',
      },
      {
        name: 'Imprimă rezumatul sau distribuie prin link și WhatsApp',
        text: 'Salvează PDF, exportă JSON/CSV sau trimite linkul #a= înainte de a verifica portalul oficial.',
      },
    ],
  },
  nav: {
    catalog: 'Căutare',
    checklist: 'Checklist',
    summary: 'Rezumat',
    guide: 'Ghid și FAQ',
    langLabel: 'Limbă',
  },
  hero: {
    kicker: 'Orientare cetățenească · 100% în browser · Fără cont și fără date sensibile',
    h1: 'Căutare orientativă de subvenții pe zonă și profil, checklist documente și rezumat',
    subtitle:
      'Filtrează liniile orientative de finanțare din Spania după Comunitate Autonomă, provincie și profil (PFA, IMM, renovare locuință, tineri și familii), organizează documentele și pregătește un rezumat imprimabil înainte de portalul oficial.',
    privacyNote:
      'Confidențialitate totală: nu introduce DNI/NIE, IBAN, parole sau Cl@ve. Totul se salvează local în browser.',
    ctaPrimary: 'Explorează subvențiile',
    ctaSecondary: 'Vezi rezumatul imprimabil',
  },
  svgDiagram: {
    title: 'Flux de pregătire în AyudasZona',
    desc: 'Diagramă în trei pași: Zonă și Profil, Checklist și Ciornă, Rezumat imprimabil și link WhatsApp.',
    step1Title: '1. Zonă și Profil',
    step1Sub: 'Regiune, provincie și categorie',
    step2Title: '2. Checklist și Ciornă',
    step2Sub: 'Documente și note nesensibile',
    step3Title: '3. Rezumat și Portal',
    step3Sub: 'PDF imprimabil, JSON/CSV, WhatsApp',
    badgeNote: 'Fără backend · Salvare locală în browser',
  },
  filters: {
    sectionTitle: '1. Filtrează ajutoarele și subvențiile pe teritoriu și profil',
    territoryLabel: 'Comunitate Autonomă / Nivel',
    provinceLabel: 'Provincie',
    allProvinces: 'Orice provincie',
    profileLabel: 'Profil / Categorie',
    searchLabel: 'Cuvânt cheie',
    searchPlaceholder: 'Ex.: chirie, panouri solare, ferestre, PFA...',
    resetFilters: 'Resetează filtrele',
    matchingCountSuffix: 'linii orientative compatibile',
    emptyTitle: 'Nu există fișe pentru această combinație exactă',
    emptySubtitle:
      'Încearcă să selectezi „Orice provincie”, „Toate / Național” sau să ștergi cuvântul cheie.',
    scopeLabels: {
      estatal: 'Nivel național',
      autonomico: 'Nivel regional',
      provincial: 'Nivel provincial / local',
    },
    statusLabels: {
      periodic: 'Apel periodic',
      check_portal: 'Verifică pe portal',
    },
    selectGrantBtn: 'Pregătește checklist',
    selectedGrantBtn: 'Selectată',
    officialSearchBtn: 'Consultă bazele oficiale',
    amountLabel: 'Sumă orientativă',
    deadlineLabel: 'Termen uzual',
  },
  workspace: {
    sectionTitle: '2. Checklist documente și ciornă de formular',
    checklistTabTitle: 'Checklist documente necesare',
    draftTabTitle: 'Ciornă pregătitoare (fără date sensibile)',
    progressLabel: 'Pregătire documentară',
    docsReadyLabel: 'documente bifate',
    clearChecklist: 'Debifează tot',
    requirementsTitle: 'Cerințe uzuale și puncte cheie',
    validityWarning:
      'Atenție la valabilitate: confirmă întotdeauna dacă apelul este deschis și citește normele pe portalul oficial sau BDNS înainte de a face cheltuieli.',
    docCategories: {
      certificado: 'Certificate fiscale și de statut',
      memoria: 'Memoriu tehnic sau descriere proiect',
      justificantes: 'Oferte, facturi, acte sau înregistrări',
      declaraciones: 'Declarații pe propria răspundere și anexe',
    },
    draftSecurityBanner:
      'Doar ciornă orientativă: NU introduce DNI/NIE, IBAN, parole sau coduri Cl@ve. Datele rămân strict în browser.',
    sensitiveWarningDetected:
      'Atenție: textul pare să conțină un tipar de DNI/NIE sau IBAN. Te rugăm să eviți datele personale sau bancare.',
    fields: {
      projectTitle: 'Titlu orientativ al proiectului sau acțiunii',
      projectTitlePlaceholder: 'Ex.: Înlocuire ferestre termoizolante în locuința principală',
      municipalityProvince: 'Localitate / provincie de execuție',
      municipalityProvincePlaceholder: 'Ex.: Sevilla (Sevilla)',
      estimatedAmount: 'Buget estimat (€)',
      estimatedAmountPlaceholder: 'Ex.: 4800',
      targetDate: 'Data țintă de depunere',
      notes: 'Note de revizuire (întrebări, autorizații, oferte)',
      notesPlaceholder: 'Ex.: Solicitare certificat fiscal actualizat și două oferte înainte de ziua 15.',
    },
    draftHintPrefix: 'Sugestie pentru această linie:',
    clearDraft: 'Șterge ciorna',
  },
  summary: {
    sectionTitle: '3. Document rezumat imprimabil și export',
    subtitle:
      'Generează o fișă curată pentru imprimare sau PDF, distribuire pe WhatsApp prin link (#a=...) sau backup JSON și CSV.',
    printBtn: 'Imprimă / Salvează PDF',
    copySummaryBtn: 'Copiază rezumat',
    copiedFeedback: 'Rezumat copiat',
    whatsappBtn: 'Trimite pe WhatsApp',
    copyLinkBtn: 'Copiază link (#a=...)',
    linkCopiedFeedback: 'Link copiat',
    exportJsonBtn: 'Exportă JSON',
    importJsonBtn: 'Importă JSON',
    exportCsvBtn: 'Exportă CSV',
    importSuccess: 'Backup JSON importat cu succes.',
    importError: 'Fișier JSON invalid sau incompatibil.',
    docHeaderTitle: 'Fișă Pregătitoare de Subvenție (Uz Orientativ)',
    generatedLabel: 'Data ciornei',
    activeTerritoryLabel: 'Regiune / Nivel',
    activeProvinceLabel: 'Provincie',
    activeProfileLabel: 'Profil',
    selectedGrantLabel: 'Linie orientativă selectată',
    officialSourceLabel: 'Referință căutare oficială',
    checklistStatusLabel: 'Stare checklist documente',
    checkedDocsHeading: 'Documente pregătite',
    pendingDocsHeading: 'Documente rămase de strâns',
    noneLabel: 'Niciunul momentan',
    draftSectionHeading: 'Date ciornă (fără informații sensibile)',
    whatsappIntro: 'Rezumat orientativ pregătit cu AyudasZona:',
  },
  ads: {
    reservedLabel: 'Spațiu publicitar',
  },
  affiliation: {
    heading: 'Materiale practice pentru organizarea dosarelor',
    subtitle:
      'Selecție de dosare, cititoare de card DNIe, ghiduri și agende pentru urmărirea termenelor.',
    disclosure:
      'Notă de afiliere: ca partener Amazon, linkurile de mai jos pot genera un comision fără cost suplimentar pentru tine.',
    items: [
      {
        title: 'Dosare și bibliorafturi cu separatoare',
        description: 'Pentru organizarea certificatelor fiscale, ofertelor și dovezilor de plată.',
        cta: 'Vezi dosare pe Amazon',
        searchQuery: 'carpetas archivadores documentos expediente separadores',
      },
      {
        title: 'Cititoare card DNIe și certificat digital',
        description: 'Cititoare USB compatibile cu DNIe pentru semnarea pe portalurile oficiale.',
        cta: 'Vezi cititoare pe Amazon',
        searchQuery: 'lector tarjetas dnie usb certificado digital',
      },
      {
        title: 'Cărți despre subvenții, IMM și renovări',
        description: 'Ghiduri practice despre antreprenoriat, fiscalitate PFA și eficiență energetică.',
        cta: 'Vezi cărți pe Amazon',
        searchQuery: 'libros emprendimiento gestion pymes autonomos reforma vivienda',
      },
      {
        title: 'Agende și planificatoare pentru termene',
        description: 'Pentru notarea datelor de deschidere, clarificări și justificări.',
        cta: 'Vezi agende pe Amazon',
        searchQuery: 'agenda planificador seguimiento plazos oficina',
      },
    ],
  },
  editorial: {
    heading: 'Ghid practic: cum să pregătești dosarul înainte de portalul electronic',
    intro:
      'Căutarea subvențiilor în Spania după regiune, provincie și profil necesită pregătire prealabilă pentru a evita respingerile din lipsă de documente.',
    sections: [
      {
        title: 'Filtrarea apelurilor pe regiune, provincie și profil',
        body: 'În Spania coexistă programe naționale, regionale (Comunități Autonome) și locale/LEADER. Filtrează mai întâi după regiunea domiciliului fiscal și apoi după profilul tău.',
      },
      {
        title: 'Documente uzuale: certificate, memorii, facturi și declarații',
        body: 'Majoritatea dosarelor cer certificate fiscale/sociale la zi, un memoriu tehnic, oferte comparative plătite prin bancă (nu numerar) și declarații de minimis.',
      },
      {
        title: 'De ce depunerea oficială cere semnătură electronică',
        body: 'Nicio unealtă orientativă nu înlocuiește portalul oficial sau BDNS. Depunerea cere Certificat Digital, DNIe sau Cl@ve și verificarea normelor publicate în monitorul oficial.',
      },
      {
        title: 'Ciornă locală și partajare fără date sensibile',
        body: 'Pregătirea titlului, bugetului estimat și listei de documente în browser evită expirarea sesiunii pe portal și permite imprimarea PDF sau trimiterea prin WhatsApp fără DNI sau IBAN.',
      },
    ],
    faqHeading: 'Întrebări frecvente',
    faqs: [
      {
        question: 'AyudasZona depune cereri oficiale la administrație?',
        answer: 'Nu. Este un instrument orientativ 100% client-side. Cererea oficială se depune exclusiv pe portalul administrației competente.',
      },
      {
        question: 'Unde sunt salvate datele mele?',
        answer: 'Exclusiv în localStorage-ul browserului tău. Nu există server. Totuși, nu introduce DNI, IBAN sau parole.',
      },
      {
        question: 'Cum funcționează linkul (#a=...) și WhatsApp?',
        answer: 'Filtrele și datele nesensibile sunt codificate direct în URL, fără server.',
      },
      {
        question: 'Pot începe lucrările înainte de a solicita subvenția?',
        answer: 'Verifică normele fiecărui apel; multe programe interzic cheltuielile anterioare depunerii.',
      },
      {
        question: 'De ce trebuie să plătesc prin transfer bancar?',
        answer: 'Auditul subvențiilor din Spania cere dovezi bancare trasabile; plățile în numerar sunt respinse.',
      },
      {
        question: 'Cum imprim sau salvez o copie de rezervă?',
        answer: 'Folosește „Imprimă / Salvează PDF” sau exportă JSON și CSV din secțiunea 3.',
      },
    ],
    disclaimerTitle: 'Notă legală și transparență',
    disclaimerBody:
      'Instrument orientativ 100% client-side cu scop exclusiv informativ și educațional: nu depune cereri oficiale, nu înlocuiește bazele de reglementare și nu constituie consultanță juridică. Nu introduce DNI/NIF, IBAN, parole sau Cl@ve.',
  },
  footer: {
    brandNote: 'AyudasZona · Instrument orientativ în browser pentru pregătirea subvențiilor în Spania.',
    canonicalLabel: 'URL canonic oficial:',
  },
};

export const BUNDLE_ZH: TranslationBundle = {
  seo: {
    title: 'AyudasZona — 西班牙各自治区及省份补贴指南、文件清单与申请摘要工具',
    description:
      '按西班牙自治区、省份和身份类别（个体户、中小企业、住房改造、青年、家庭）筛选参考补贴项目，整理所需文件清单并生成可打印摘要，助力前往官方电子政务大厅申报。',
    ogTitle: 'AyudasZona — 西班牙分区域补贴查询、材料清单与打印摘要',
    ogDescription:
      '纯浏览器本地运行：按地区与人群筛选参考补助，勾选材料清单并导出无敏感信息摘要。',
    howToName: '前往西班牙官方电子政务平台前如何准备补贴申请材料',
    howToSteps: [
      {
        name: '按自治区、省份和身份类别筛选补贴',
        text: '选择所在自治区、省份与身份类别（个体经营者、中小企业、住房、青年或家庭）。',
      },
      {
        name: '勾选材料清单并填写无敏感信息草稿',
        text: '核对税务社保证明、技术说明、报价单和声明文件，切勿输入身份证号、IBAN 银行账号或 Cl@ve。',
      },
      {
        name: '打印摘要或通过链接与 WhatsApp 分享',
        text: '导出 PDF、JSON/CSV 或生成 #a= 分享链接，随后前往官方门户核对最新公告细则。',
      },
    ],
  },
  nav: {
    catalog: '补贴查询',
    checklist: '材料清单',
    summary: '申请摘要',
    guide: '指南与问答',
    langLabel: '语言',
  },
  hero: {
    kicker: '公民指引 · 100% 浏览器本地运行 · 无需注册且不收集敏感数据',
    h1: '按地区与身份查询西班牙参考补贴、材料清单及打印摘要工具',
    subtitle:
      '按自治区、省份及身份类别（个体户、中小企业、住房节能改造、青年就业与家庭出行）筛选参考补助项目，整理必备材料清单并生成清晰的可打印摘要，助您高效前往官方电子政务平台。',
    privacyNote:
      '隐私安全设计：切勿输入 DNI/NIE、IBAN 银行账号、密码或 Cl@ve 验证码。所有数据仅保存在您的浏览器本地。',
    ctaPrimary: '按地区浏览补贴',
    ctaSecondary: '查看申请摘要',
  },
  svgDiagram: {
    title: 'AyudasZona 申请准备流程',
    desc: '三步流程示意：地区与身份筛选 -> 材料清单与草稿 -> 可打印摘要与 WhatsApp 分享。',
    step1Title: '1. 地区与身份',
    step1Sub: '自治区、省份与类别',
    step2Title: '2. 清单与草稿',
    step2Sub: '文件勾选与安全备注',
    step3Title: '3. 摘要与官网',
    step3Sub: '打印 PDF、JSON/CSV 与分享',
    badgeNote: '无后端服务器 · 浏览器本地存储',
  },
  filters: {
    sectionTitle: '1. 按地区、省份和身份筛选补贴与补助',
    territoryLabel: '自治区 / 适用范围',
    provinceLabel: '省份',
    allProvinces: '不限省份',
    profileLabel: '身份 / 类别',
    searchLabel: '关键词搜索',
    searchPlaceholder: '例如：零社保费、租房、门窗、光伏、POS...',
    resetFilters: '重置筛选',
    matchingCountSuffix: '项匹配的参考补贴',
    emptyTitle: '当前筛选组合暂无匹配条目',
    emptySubtitle: '请尝试将省份改为“不限省份”，或将地区扩大为“全部 / 西班牙全国”，或清空关键词。',
    scopeLabels: {
      estatal: '国家级项目',
      autonomico: '自治区级项目',
      provincial: '省级 / 地方项目',
    },
    statusLabels: {
      periodic: '定期开放申报',
      check_portal: '需在官网核实有效期',
    },
    selectGrantBtn: '准备材料清单',
    selectedGrantBtn: '已选中',
    officialSearchBtn: '检索官方细则',
    amountLabel: '参考金额',
    deadlineLabel: '常见申报期',
  },
  workspace: {
    sectionTitle: '2. 材料清单与无敏感信息申报草稿',
    checklistTabTitle: '必备材料清单',
    draftTabTitle: '申报准备草稿（无敏感信息）',
    progressLabel: '材料准备进度',
    docsReadyLabel: '项文件已备齐',
    clearChecklist: '清空勾选',
    requirementsTitle: '常见条件与核查要点',
    validityWarning:
      '有效期提示：在产生任何支出或采购前，请务必前往官方电子政务平台或 BDNS 核实当前是否开放申报及最新细则。',
    docCategories: {
      certificado: '税务、社保及身份合规证明',
      memoria: '项目说明或技术方案书',
      justificantes: '报价单、发票、产权/租房或登记凭证',
      declaraciones: '责任声明与申请表附件',
    },
    draftSecurityBanner:
      '仅作本地草稿：请勿输入 DNI/NIE、IBAN 银行账号、密码或 Cl@ve。所有内容仅存储在当前浏览器中。',
    sensitiveWarningDetected:
      '安全提示：文本中似乎包含类似 DNI/NIE 或 IBAN 的格式，请勿填写个人证件号或银行账号。',
    fields: {
      projectTitle: '项目或申请事项参考标题',
      projectTitlePlaceholder: '例如：自住房节能门窗更换改造',
      municipalityProvince: '实施所在市镇 / 省份',
      municipalityProvincePlaceholder: '例如：塞维利亚 (Sevilla)',
      estimatedAmount: '预计支出金额 (€)',
      estimatedAmountPlaceholder: '例如：4800',
      targetDate: '计划提交日期',
      notes: '核查备忘（代书咨询、市政许可、比价记录）',
      notesPlaceholder: '例如：15日前取得最新税务登记证明并收集两家施工报价单。',
    },
    draftHintPrefix: '该项目填写建议：',
    clearDraft: '清空草稿',
  },
  summary: {
    sectionTitle: '3. 可打印申请摘要与数据导出',
    subtitle:
      '生成整洁的可打印/PDF 摘要单，通过无后端链接（#a=...）分享到 WhatsApp，或导出 JSON / CSV 备份。',
    printBtn: '打印 / 保存 PDF',
    copySummaryBtn: '复制摘要文本',
    copiedFeedback: '摘要已复制',
    whatsappBtn: '通过 WhatsApp 分享',
    copyLinkBtn: '复制分享链接 (#a=...)',
    linkCopiedFeedback: '链接已复制',
    exportJsonBtn: '导出 JSON',
    importJsonBtn: '导入 JSON',
    exportCsvBtn: '导出 CSV',
    importSuccess: 'JSON 备份导入成功。',
    importError: 'JSON 文件无效或不兼容。',
    docHeaderTitle: '补贴申请准备摘要表（参考用途）',
    generatedLabel: '草稿日期',
    activeTerritoryLabel: '自治区 / 范围',
    activeProvinceLabel: '省份',
    activeProfileLabel: '身份类别',
    selectedGrantLabel: '已选参考补贴项目',
    officialSourceLabel: '官方检索参考',
    checklistStatusLabel: '材料清单完成度',
    checkedDocsHeading: '已准备就绪的文件',
    pendingDocsHeading: '尚待补充的文件',
    noneLabel: '暂无',
    draftSectionHeading: '申报草稿数据（不含敏感信息）',
    whatsappIntro: '通过 AyudasZona 整理的补贴申请参考摘要：',
  },
  ads: {
    reservedLabel: '广告预留位',
  },
  affiliation: {
    heading: '整理申报材料与电子政务办公实用工具',
    subtitle: '精选文件分类夹、DNIe 读卡器、实用指南书籍及日程本，助您有条理地准备材料。',
    disclosure: '联盟推广声明：作为亚马逊合作伙伴，通过以下链接购买可能会为我们带来佣金，且不会增加您的任何额外费用。',
    items: [
      {
        title: '文件分类夹与档案收纳册',
        description: '多隔层风琴夹，方便分类存放报价单、完税证明及银行回单。',
        cta: '在亚马逊查看收纳夹',
        searchQuery: 'carpetas archivadores documentos expediente separadores',
      },
      {
        title: 'DNIe 智能卡读卡器与办公配件',
        description: '兼容西班牙电子身份证与数字证书的 USB 读卡器，便于在政府官网签名。',
        cta: '在亚马逊查看读卡器',
        searchQuery: 'lector tarjetas dnie usb certificado digital',
      },
      {
        title: '创业补贴、中小企业与家装指南书籍',
        description: '关于西班牙中小企业管理、个体户税务及住房节能改造的实用参考书。',
        cta: '在亚马逊查看图书',
        searchQuery: 'libros emprendimiento gestion pymes autonomos reforma vivienda',
      },
      {
        title: '截止日期追踪日程本',
        description: '用于记录各类补贴开放窗口期、补正期限及核销节点的办公记事本。',
        cta: '在亚马逊查看日程本',
        searchQuery: 'agenda planificador seguimiento plazos oficina',
      },
    ],
  },
  editorial: {
    heading: '实用指南：前往西班牙官方电子政务平台前如何做好准备',
    intro:
      '按自治区、省份和身份查询西班牙补贴时，提前整理材料至关重要。许多项目额度用完即止，或因形式材料缺失而被退回。',
    sections: [
      {
        title: '如何按自治区、省份和身份准确筛选',
        body: '西班牙补贴分为国家层面、各自治区管理项目以及省级或 LEADER 乡村发展项目。建议先按税务或施工所在地筛选，再结合自身身份缩小范围。',
      },
      {
        title: '常见必备材料：证明、方案、发票与声明',
        body: '大多数申报包含四类材料：税务及社保合规证明、项目技术说明或能效证书、三方比价报价单及银行转账付款凭证（通常不接受现金）、以及微额补贴等责任声明。',
      },
      {
        title: '为何正式提交必须使用电子签名并核对官方公告',
        body: '任何指引工具均不能替代官方电子大厅或国家补贴数据库（BDNS）。正式申报需持有数字证书、DNIe 或 Cl@ve，并核对是否允许申报前先行支出。',
      },
      {
        title: '本地草稿与安全分享，远离敏感数据泄露',
        body: '官方网页常因短暂无操作而超时退出。提前在本地准备好项目标题、预算与清单，可一键打印 PDF 或通过 #a= 链接发给会计或合伙人，全程不触碰证件号或银行卡号。',
      },
    ],
    faqHeading: '常见问题解答',
    faqs: [
      {
        question: 'AyudasZona 会代我向政府部门正式提交申请吗？',
        answer: '不会。本工具 100% 在本地浏览器运行，仅用于信息查询与材料整理，正式申请必须前往对应主管机构的官方电子大厅提交。',
      },
      {
        question: '我的材料清单和草稿保存在哪里？',
        answer: '全部保存在您自己浏览器的 localStorage 中，无任何远程服务器。但仍请勿输入 DNI、IBAN 或密码。',
      },
      {
        question: '链接分享 (#a=...) 与 WhatsApp 分享是如何工作的？',
        answer: '筛选条件、勾选状态和无敏感草稿会被编码到网址锚点 #a=... 中，接收者打开即可还原您的准备进度。',
      },
      {
        question: '可以在提交申请前先动工或购买设备吗？',
        answer: '请务必查阅具体公告细则。许多企业、乡村或节能补贴要求具备“激励效应”或未动工核查，禁止提前采购或施工。',
      },
      {
        question: '为什么必须通过银行转账付款而不能使用现金？',
        answer: '西班牙补贴审计要求提供可追溯的银行付款凭证以核实资金流向，现金支付在核销阶段通常不予认可。',
      },
      {
        question: '如何打印或备份我的准备记录？',
        answer: '点击第 3 部分的“打印 / 保存 PDF”即可获得无广告的整洁打印版，也可导出 JSON 或 CSV 文件存档。',
      },
    ],
    disclaimerTitle: '法律声明与透明度提示',
    disclaimerBody:
      '本工具为 100% 客户端本地运行的参考查询、材料清单与申请草稿辅助工具，仅供信息参考与教育用途：不代办官方申报、不替代现行官方公告细则，亦不构成法律或行政咨询。请勿输入 DNI/NIF、IBAN、密码、Cl@ve 或敏感个人数据。',
  },
  footer: {
    brandNote: 'AyudasZona · 纯前端本地运行的西班牙补贴与材料整理指南。',
    canonicalLabel: '官方规范网址：',
  },
};

export const BUNDLE_FR: TranslationBundle = {
  seo: {
    title:
      'AyudasZona — Guide des aides et subventions en Espagne par région et profil | Checklist',
    description:
      'Recherchez des aides et subventions en Espagne par Communauté autonome, province et profil (indépendants, PME, logement, jeunes, familles), préparez la checklist des documents et imprimez votre synthèse.',
    ogTitle: 'AyudasZona — Recherche d’aides en Espagne par région et checklist documentaire',
    ogDescription:
      'Filtrez les aides indicatives par région, cochez vos justificatifs en local et imprimez une fiche récapitulative sans données sensibles.',
    howToName: 'Comment préparer une demande d’aide avant d’accéder au portail officiel',
    howToSteps: [
      {
        name: 'Filtrer par Communauté autonome, province et profil',
        text: 'Sélectionnez votre région, votre province et votre catégorie (indépendant, PME, logement, jeune ou famille).',
      },
      {
        name: 'Compléter la checklist et le brouillon sans données sensibles',
        text: 'Vérifiez attestations, mémoires, devis et déclarations sans saisir de DNI/NIE, IBAN ou Cl@ve.',
      },
      {
        name: 'Imprimer la synthèse ou partager via lien et WhatsApp',
        text: 'Exportez en PDF, JSON/CSV ou lien #a= avant de consulter les bases officielles sur le portail administratif.',
      },
    ],
  },
  nav: {
    catalog: 'Recherche',
    checklist: 'Checklist',
    summary: 'Synthèse',
    guide: 'Guide & FAQ',
    langLabel: 'Langue',
  },
  hero: {
    kicker: 'Orientation citoyenne · 100 % dans votre navigateur · Sans compte ni données sensibles',
    h1: 'Recherche indicative d’aides par région et profil, checklist documentaire et synthèse',
    subtitle:
      'Filtrez les dispositifs d’aides en Espagne par Communauté autonome, province et profil (indépendants, PME, rénovation de logement, jeunes et familles), organisez vos pièces justificatives et générez une synthèse imprimable avant le dépôt officiel.',
    privacyNote:
      'Confidentialité par défaut : ne saisissez jamais de DNI/NIE, IBAN, mots de passe ou codes Cl@ve. Tout reste en local.',
    ctaPrimary: 'Explorer les aides par région',
    ctaSecondary: 'Voir la synthèse imprimable',
  },
  svgDiagram: {
    title: 'Parcours de préparation sur AyudasZona',
    desc: 'Schéma en trois étapes : Région et Profil, Checklist et Brouillon, Synthèse imprimable et lien WhatsApp.',
    step1Title: '1. Région & Profil',
    step1Sub: 'Communauté, province et catégorie',
    step2Title: '2. Checklist & Brouillon',
    step2Sub: 'Justificatifs et notes sécurisées',
    step3Title: '3. Synthèse & Portail',
    step3Sub: 'PDF imprimable, JSON/CSV, WhatsApp',
    badgeNote: 'Sans serveur · Sauvegarde locale dans le navigateur',
  },
  filters: {
    sectionTitle: '1. Filtrer les aides et subventions par territoire et profil',
    territoryLabel: 'Communauté autonome / Niveau',
    provinceLabel: 'Province',
    allProvinces: 'Toutes les provinces',
    profileLabel: 'Profil / Catégorie',
    searchLabel: 'Mot-clé',
    searchPlaceholder: 'Ex. : loyer, solaire, fenêtres, indépendant...',
    resetFilters: 'Réinitialiser',
    matchingCountSuffix: 'aides indicatives correspondantes',
    emptyTitle: 'Aucune fiche ne correspond exactement à ces critères',
    emptySubtitle:
      'Essayez de choisir « Toutes les provinces », d’élargir à « Toutes / National » ou d’effacer le mot-clé.',
    scopeLabels: {
      estatal: 'Niveau national',
      autonomico: 'Niveau régional',
      provincial: 'Niveau provincial / local',
    },
    statusLabels: {
      periodic: 'Appel périodique',
      check_portal: 'Vérifier sur le portail',
    },
    selectGrantBtn: 'Préparer la checklist',
    selectedGrantBtn: 'Sélectionnée',
    officialSearchBtn: 'Consulter les bases officielles',
    amountLabel: 'Montant indicatif',
    deadlineLabel: 'Calendrier habituel',
  },
  workspace: {
    sectionTitle: '2. Checklist des pièces et brouillon préparatoire',
    checklistTabTitle: 'Checklist des documents requis',
    draftTabTitle: 'Brouillon préparatoire (sans données sensibles)',
    progressLabel: 'Avancement du dossier',
    docsReadyLabel: 'pièces cochées',
    clearChecklist: 'Tout décocher',
    requirementsTitle: 'Conditions habituelles et points clés',
    validityWarning:
      'Rappel de validité : vérifiez toujours l’ouverture de l’appel et les bases réglementaires sur le portail officiel ou la BDNS avant d’engager des dépenses.',
    docCategories: {
      certificado: 'Attestations fiscales, sociales et statut',
      memoria: 'Mémoire technique ou descriptif',
      justificantes: 'Devis, factures, baux ou immatriculation',
      declaraciones: 'Attestations sur l’honneur et annexes',
    },
    draftSecurityBanner:
      'Brouillon indicatif uniquement : ne saisissez PAS de DNI/NIE, IBAN, mots de passe ou codes Cl@ve. Stockage strictement local.',
    sensitiveWarningDetected:
      'Attention : le texte semble contenir un format de DNI/NIE ou d’IBAN. Par sécurité, évitez toute donnée personnelle ou bancaire.',
    fields: {
      projectTitle: 'Titre indicatif du projet ou de l’action',
      projectTitlePlaceholder: 'Ex. : Remplacement de fenêtres isolantes dans la résidence principale',
      municipalityProvince: 'Commune / province d’exécution',
      municipalityProvincePlaceholder: 'Ex. : Séville (Séville)',
      estimatedAmount: 'Montant estimé (€)',
      estimatedAmountPlaceholder: 'Ex. : 4800',
      targetDate: 'Date ou échéance visée',
      notes: 'Notes de suivi (questions, permis, devis)',
      notesPlaceholder: 'Ex. : Demander l’attestation fiscale à jour et réunir deux devis avant le 15.',
    },
    draftHintPrefix: 'Conseil pour cette aide :',
    clearDraft: 'Effacer le brouillon',
  },
  summary: {
    sectionTitle: '3. Document de synthèse imprimable et export',
    subtitle:
      'Générez une fiche propre à imprimer ou enregistrer en PDF, partager sur WhatsApp via un lien (#a=...) ou sauvegarder en JSON et CSV.',
    printBtn: 'Imprimer / Enregistrer PDF',
    copySummaryBtn: 'Copier la synthèse',
    copiedFeedback: 'Synthèse copiée',
    whatsappBtn: 'Partager sur WhatsApp',
    copyLinkBtn: 'Copier le lien (#a=...)',
    linkCopiedFeedback: 'Lien copié',
    exportJsonBtn: 'Exporter JSON',
    importJsonBtn: 'Importer JSON',
    exportCsvBtn: 'Exporter CSV',
    importSuccess: 'Sauvegarde JSON importée avec succès.',
    importError: 'Fichier JSON invalide ou incompatible.',
    docHeaderTitle: 'Dossier Préparatoire d’Aide / Subvention (Usage Indicatif)',
    generatedLabel: 'Date du brouillon',
    activeTerritoryLabel: 'Région / Niveau',
    activeProvinceLabel: 'Province',
    activeProfileLabel: 'Profil',
    selectedGrantLabel: 'Dispositif indicatif sélectionné',
    officialSourceLabel: 'Référence de recherche officielle',
    checklistStatusLabel: 'État de la checklist',
    checkedDocsHeading: 'Documents marqués comme prêts',
    pendingDocsHeading: 'Documents restant à réunir',
    noneLabel: 'Aucun pour le moment',
    draftSectionHeading: 'Données du brouillon (sans informations sensibles)',
    whatsappIntro: 'Synthèse indicative préparée avec AyudasZona :',
  },
  ads: {
    reservedLabel: 'Espace publicitaire',
  },
  affiliation: {
    heading: 'Fournitures utiles pour organiser vos dossiers administratifs',
    subtitle:
      'Sélection de chemises, lecteurs de carte DNIe, ouvrages pratiques et agendas pour suivre vos échéances.',
    disclosure:
      'Information d’affiliation : en tant que Partenaire Amazon, les liens ci-dessous peuvent générer une commission sans surcoût pour vous.',
    items: [
      {
        title: 'Chemises et classeurs à onglets',
        description: 'Pour séparer devis, attestations fiscales et justificatifs bancaires.',
        cta: 'Voir les classeurs sur Amazon',
        searchQuery: 'carpetas archivadores documentos expediente separadores',
      },
      {
        title: 'Lecteurs de carte DNIe et certificat numérique',
        description: 'Lecteurs USB compatibles DNIe pour signer vos démarches sur les portails officiels.',
        cta: 'Voir les lecteurs sur Amazon',
        searchQuery: 'lector tarjetas dnie usb certificado digital',
      },
      {
        title: 'Livres sur les aides, PME et rénovation',
        description: 'Guides pratiques sur l’entrepreneuriat, la gestion de PME et la rénovation énergétique.',
        cta: 'Voir les livres sur Amazon',
        searchQuery: 'libros emprendimiento gestion pymes autonomos reforma vivienda',
      },
      {
        title: 'Agendas et carnets de suivi des délais',
        description: 'Pour noter les dates d’ouverture, compléments de dossier et justifications.',
        cta: 'Voir les agendas sur Amazon',
        searchQuery: 'agenda planificador seguimiento plazos oficina',
      },
    ],
  },
  editorial: {
    heading: 'Guide pratique : préparer sa demande d’aide avant le portail électronique',
    intro:
      'Rechercher des aides en Espagne par Communauté autonome, province et profil exige une bonne préparation afin d’éviter les rejets pour pièce manquante.',
    sections: [
      {
        title: 'Filtrer par Communauté autonome, province et profil',
        body: 'L’Espagne combine des aides nationales, régionales (gérées par chaque Communauté autonome) et locales/LEADER. Filtrez d’abord selon votre résidence fiscale ou lieu des travaux, puis par profil.',
      },
      {
        title: 'Pièces courantes : attestations, mémoires, factures et déclarations',
        body: 'Un dossier réunit généralement des attestations fiscales et sociales à jour, un mémoire technique, des devis et paiements bancaires traçables (espèces exclues), ainsi que des déclarations sur l’honneur.',
      },
      {
        title: 'Signature électronique et vérification des bases officielles',
        body: 'Aucun guide ne remplace le portail administratif ou la BDNS. Le dépôt exige un Certificat Numérique, DNIe ou Cl@ve et la vérification des conditions d’éligibilité des dépenses.',
      },
      {
        title: 'Brouillon local et partage sécurisé sans données sensibles',
        body: 'Les portails expirent rapidement en cas d’inactivité. Préparez votre intitulé, budget estimé et checklist ici pour imprimer un PDF ou partager un lien WhatsApp sans exposer de DNI ni d’IBAN.',
      },
    ],
    faqHeading: 'Questions fréquentes',
    faqs: [
      {
        question: 'AyudasZona dépose-t-il des demandes officielles auprès de l’administration ?',
        answer: 'Non. C’est un outil 100 % local d’orientation et de préparation. Le dépôt officiel se fait toujours sur le portail de l’organisme compétent.',
      },
      {
        question: 'Où sont stockées mes notes et ma checklist ?',
        answer: 'Uniquement dans le localStorage de votre navigateur, sans serveur distant. Ne saisissez toutefois jamais de DNI, IBAN ou mot de passe.',
      },
      {
        question: 'Comment fonctionnent le lien (#a=...) et le bouton WhatsApp ?',
        answer: 'Vos filtres, cases cochées et brouillon non sensible sont encodés dans le fragment #a=... de l’URL sur votre appareil.',
      },
      {
        question: 'Puis-je commencer les travaux avant de déposer la demande ?',
        answer: 'Vérifiez impérativement le règlement de l’appel : beaucoup d’aides exigent de ne pas démarrer les dépenses avant le dépôt.',
      },
      {
        question: 'Pourquoi faut-il payer les factures par virement bancaire ?',
        answer: 'Les contrôles exigent une preuve bancaire nominative ; les paiements en espèces sont généralement refusés.',
      },
      {
        question: 'Comment imprimer ou sauvegarder ma préparation ?',
        answer: 'Utilisez « Imprimer / Enregistrer PDF » ou exportez un fichier JSON/CSV depuis la section 3.',
      },
    ],
    disclaimerTitle: 'Mentions légales et transparence',
    disclaimerBody:
      'Outil indicatif 100 % client-side à but purement informatif et éducatif : il ne dépose aucune demande officielle, ne remplace pas les textes réglementaires et ne constitue pas un conseil juridique. Ne saisissez ni DNI/NIF, ni IBAN, ni mot de passe, ni Cl@ve.',
  },
  footer: {
    brandNote: 'AyudasZona · Outil indicatif local pour préparer vos demandes d’aides en Espagne.',
    canonicalLabel: 'URL canonique officielle :',
  },
};
