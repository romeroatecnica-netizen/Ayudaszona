import type { ProfileId, SupportedLang, TerritoryId } from '../types/grants';

export interface TerritoryDefinition {
  id: TerritoryId;
  names: Record<SupportedLang, string>;
  provinces: string[];
}

export const TERRITORIES: TerritoryDefinition[] = [
  {
    id: 'all',
    names: {
      es: 'Todas / Estatal',
      en: 'All / National (Spain)',
      ar: 'الكل / على مستوى الدولة',
      ary: 'الكل / على مستوى إسبانيا كاملة',
      ro: 'Toate / Național',
      zh: '全部 / 西班牙全国',
      fr: 'Toutes / National',
    },
    provinces: [],
  },
  {
    id: 'madrid',
    names: {
      es: 'Comunidad de Madrid',
      en: 'Community of Madrid',
      ar: 'إقليم مدريد',
      ary: 'جهة مدريد',
      ro: 'Comunitatea Madrid',
      zh: '马德里自治区',
      fr: 'Communauté de Madrid',
    },
    provinces: ['Madrid'],
  },
  {
    id: 'cataluna',
    names: {
      es: 'Cataluña',
      en: 'Catalonia',
      ar: 'كتالونيا',
      ary: 'كتالونيا',
      ro: 'Catalonia',
      zh: '加泰罗尼亚',
      fr: 'Catalogne',
    },
    provinces: ['Barcelona', 'Girona', 'Lleida', 'Tarragona'],
  },
  {
    id: 'andalucia',
    names: {
      es: 'Andalucía',
      en: 'Andalusia',
      ar: 'الأندلس',
      ary: 'الأندلس',
      ro: 'Andaluzia',
      zh: '安达卢西亚',
      fr: 'Andalousie',
    },
    provinces: [
      'Almería',
      'Cádiz',
      'Córdoba',
      'Granada',
      'Huelva',
      'Jaén',
      'Málaga',
      'Sevilla',
    ],
  },
  {
    id: 'valencia',
    names: {
      es: 'Comunitat Valenciana',
      en: 'Valencian Community',
      ar: 'منطقة فالنسيا',
      ary: 'جهة فالنسيا',
      ro: 'Comunitatea Valenciană',
      zh: '瓦伦西亚自治区',
      fr: 'Communauté valencienne',
    },
    provinces: ['Alicante / Alacant', 'Castellón / Castelló', 'Valencia / València'],
  },
  {
    id: 'euskadi',
    names: {
      es: 'País Vasco',
      en: 'Basque Country',
      ar: 'إقليم الباسك',
      ary: 'بلاد الباسك',
      ro: 'Țara Bascilor',
      zh: '巴斯克自治区',
      fr: 'Pays basque',
    },
    provinces: ['Álava / Araba', 'Bizkaia', 'Gipuzkoa'],
  },
  {
    id: 'galicia',
    names: {
      es: 'Galicia',
      en: 'Galicia',
      ar: 'غاليسيا',
      ary: 'غاليسيا',
      ro: 'Galicia',
      zh: '加利西亚',
      fr: 'Galice',
    },
    provinces: ['A Coruña', 'Lugo', 'Ourense', 'Pontevedra'],
  },
  {
    id: 'cyl',
    names: {
      es: 'Castilla y León',
      en: 'Castile and León',
      ar: 'قشتالة وليون',
      ary: 'كاستيا وليون',
      ro: 'Castilia și León',
      zh: '卡斯蒂利亚-莱昂',
      fr: 'Castille-et-León',
    },
    provinces: [
      'Ávila',
      'Burgos',
      'León',
      'Palencia',
      'Salamanca',
      'Segovia',
      'Soria',
      'Valladolid',
      'Zamora',
    ],
  },
  {
    id: 'otras',
    names: {
      es: 'Otras CC. AA.',
      en: 'Other Autonomous Regions',
      ar: 'أقاليم أخرى',
      ary: 'جهات أخرى فإسبانيا',
      ro: 'Alte comunități autonome',
      zh: '其他自治区',
      fr: 'Autres régions autonomes',
    },
    provinces: [
      'Aragón (Huesca, Teruel, Zaragoza)',
      'Asturias',
      'Canarias (Las Palmas, S.C. Tenerife)',
      'Cantabria',
      'Castilla-La Mancha',
      'Extremadura (Badajoz, Cáceres)',
      'Illes Balears',
      'La Rioja',
      'Navarra',
      'Región de Murcia',
      'Ceuta / Melilla',
    ],
  },
];

export interface ProfileDefinition {
  id: ProfileId;
  names: Record<SupportedLang, string>;
}

export const PROFILES: ProfileDefinition[] = [
  {
    id: 'all',
    names: {
      es: 'Todos los perfiles',
      en: 'All profiles',
      ar: 'جميع الفئات',
      ary: 'جميع الفئات',
      ro: 'Toate profilurile',
      zh: '全部类别',
      fr: 'Tous les profils',
    },
  },
  {
    id: 'autonomos',
    names: {
      es: 'Autónomos y emprendedores',
      en: 'Self-employed & entrepreneurs',
      ar: 'العاملون لحسابهم الخاص ورواد الأعمال',
      ary: 'المقاولين الذاتيين وأصحاب المشاريع',
      ro: 'Persoane fizice autorizate și antreprenori',
      zh: '个体经营者与创业者',
      fr: 'Indépendants et entrepreneurs',
    },
  },
  {
    id: 'pymes',
    names: {
      es: 'Pymes y comercios',
      en: 'SMEs & local shops',
      ar: 'الشركات الصغيرة والمتوسطة والمتاجر',
      ary: 'الشركات الصغيرة والمتوسطة والمحلات',
      ro: 'IMM-uri și comerț local',
      zh: '中小企业与商铺',
      fr: 'PME et commerces',
    },
  },
  {
    id: 'vivienda',
    names: {
      es: 'Vivienda, rehabilitación y energía',
      en: 'Housing, renovation & energy',
      ar: 'السكن والترميم وكفاءة الطاقة',
      ary: 'السكن والإصلاح والطاقة',
      ro: 'Locuințe, renovare și energie',
      zh: '住房、翻新与节能',
      fr: 'Logement, rénovation et énergie',
    },
  },
  {
    id: 'jovenes',
    names: {
      es: 'Jóvenes, empleo y formación',
      en: 'Youth, employment & training',
      ar: 'الشباب والتوظيف والتدريب',
      ary: 'الشباب والشغل والتكوين',
      ro: 'Tineri, angajare și formare',
      zh: '青年、就业与培训',
      fr: 'Jeunes, emploi et formation',
    },
  },
  {
    id: 'familias',
    names: {
      es: 'Familias y movilidad',
      en: 'Families & mobility',
      ar: 'الأسر والتنقل المستدام',
      ary: 'العائلات والتنقل',
      ro: 'Familii și mobilitate',
      zh: '家庭与出行补助',
      fr: 'Familles et mobilité',
    },
  },
];

export function getProvincesForTerritory(territoryId: TerritoryId): string[] {
  if (territoryId === 'all') {
    const allProvinces: string[] = [];
    for (const t of TERRITORIES) {
      if (t.id !== 'all') {
        allProvinces.push(...t.provinces);
      }
    }
    return allProvinces;
  }
  const found = TERRITORIES.find((t) => t.id === territoryId);
  return found ? found.provinces : [];
}
