import { supabase, isSupabaseConfigured } from './supabase';
import { Product, ProductTechSpecs, Coupon, CheckoutResult } from '../types';

export const normalizeTechSpecs = (specs?: ProductTechSpecs | null): ProductTechSpecs | null => {
  if (!specs || typeof specs !== 'object') return null;

  const cleanStr = (val?: string) => (typeof val === 'string' ? val.trim() : '');
  const features = Array.isArray(specs.tech_features)
    ? specs.tech_features.map((f) => cleanStr(f)).filter(Boolean)
    : [];

  const cleaned: ProductTechSpecs = {};
  if (cleanStr(specs.tech_title)) cleaned.tech_title = cleanStr(specs.tech_title);
  if (cleanStr(specs.tech_description)) cleaned.tech_description = cleanStr(specs.tech_description);
  if (features.length > 0) cleaned.tech_features = features;
  if (cleanStr(specs.spec_card_badge)) cleaned.spec_card_badge = cleanStr(specs.spec_card_badge);
  if (cleanStr(specs.spec_card_title)) cleaned.spec_card_title = cleanStr(specs.spec_card_title);
  if (cleanStr(specs.spec_card_description)) cleaned.spec_card_description = cleanStr(specs.spec_card_description);
  if (cleanStr(specs.spec_metric_label)) cleaned.spec_metric_label = cleanStr(specs.spec_metric_label);
  if (cleanStr(specs.spec_metric_value)) cleaned.spec_metric_value = cleanStr(specs.spec_metric_value);
  if (cleanStr(specs.compat_title)) cleaned.compat_title = cleanStr(specs.compat_title);
  if (cleanStr(specs.compat_description)) cleaned.compat_description = cleanStr(specs.compat_description);
  if (cleanStr(specs.compat_models)) cleaned.compat_models = cleanStr(specs.compat_models);
  if (cleanStr(specs.compat_displacement)) cleaned.compat_displacement = cleanStr(specs.compat_displacement);
  if (cleanStr(specs.compat_position)) cleaned.compat_position = cleanStr(specs.compat_position);
  if (cleanStr(specs.compat_mounting)) cleaned.compat_mounting = cleanStr(specs.compat_mounting);

  return Object.keys(cleaned).length > 0 ? cleaned : null;
};

export const getDefaultCategoryPhoto = (category?: string): string => {
  const norm = (category || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (norm.includes('casco')) return '/categories/cascos.png';
  if (norm.includes('accesorio')) return '/categories/accesorios.png';
  if (norm.includes('repuesto') || norm.includes('arrastre')) return '/categories/repuestos.png';
  if (norm.includes('llanta')) return '/categories/llantas.png';
  if (norm.includes('bater')) return '/categories/baterias.png';
  if (norm.includes('tanque')) return '/categories/tanques.png';
  if (norm.includes('farola')) return '/categories/farolas.png';
  if (norm.includes('defensa')) return '/categories/defensas.png';
  if (norm.includes('espejo')) return '/categories/espejos.png';
  if (norm.includes('carenaje')) return '/categories/carenajes.png';
  if (norm.includes('freno')) return '/categories/frenos.png';
  if (norm.includes('mantenimiento') || norm.includes('aceite') || norm.includes('lube')) return '/categories/mantenimiento.png';
  return '/categories/repuestos.png';
};

// Initial local catalog matching the exact real inventory CSV
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'b0000001-0000-0000-0000-000000000001',
    sku: 'TAN2011N',
    name: 'Tanque Gasolina Boxer CT',
    slug: 'tanque-gasolina-boxer-ct-tan2011n',
    price: 200000,
    discount_price: 165000,
    wholesale_price: 165000,
    stock_qty: 25,
    category: 'Tanques',
    brand: 'Duvox/Twin',
    rating: 5.0,
    reviews_count: 148,
    description: 'Tanque de gasolina metálico de alta resistencia para Bajaj Boxer CT 100. Fabricado en lámina de calibre original con tratamiento anticorrosivo interno y pintura electrostática bicapa para máxima durabilidad en climas cálidos y húmedos.',
    length_mm: 540,
    width_mm: 320,
    height_mm: 260,
    package_details: 'Caja individual de exportación reforzada con plástico burbuja y protectores de esquinas',
    cbm_pc: 0.044928,
    gross_weight_kg: 4.20,
    net_weight_kg: 3.60,
    images: ['/categories/tanques.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000002-0000-0000-0000-000000000002',
    sku: 'BX14080068',
    name: 'Farola NMAX Connect LED',
    slug: 'farola-n-max-connect-bx14080068',
    price: 350000,
    discount_price: 266000,
    wholesale_price: 266000,
    stock_qty: 15,
    category: 'Farolas',
    brand: 'Growsun',
    rating: 4.9,
    reviews_count: 92,
    description: 'Farola frontal completa con tecnología LED de alto flujo luminoso para Yamaha NMAX Connected (V2). Lente de policarbonato con tratamiento anti-UV resistente al amarillamiento y reflectores parabólicos de alta penetración.',
    length_mm: 380,
    width_mm: 300,
    height_mm: 240,
    package_details: 'Caja acolchada con moldes de espuma preformada anti-impacto',
    cbm_pc: 0.027360,
    gross_weight_kg: 2.10,
    net_weight_kg: 1.70,
    images: ['/categories/farolas.png'],
    videos: [],
    is_active: true,
    status_text: 'Por agotarse'
  },
  {
    id: 'b0000003-0000-0000-0000-000000000003',
    sku: '827379',
    name: 'Farola NMAX V1 Original Quality',
    slug: 'farola-n-max-v1-827379',
    price: 155000,
    discount_price: null,
    wholesale_price: 155000,
    stock_qty: 15,
    category: 'Farolas',
    brand: 'Gx Motor',
    rating: 4.8,
    reviews_count: 64,
    description: 'Farola delantera para Yamaha NMAX V1 (2016-2020). Calce directo OEM sin modificaciones en arnés de cableado. Sellado hermético para impedir la entrada de polvo y humedad en días de lluvia.',
    length_mm: 360,
    width_mm: 290,
    height_mm: 220,
    package_details: 'Caja reforzada con soporte perimetral de amortiguación',
    cbm_pc: 0.022968,
    gross_weight_kg: 1.85,
    net_weight_kg: 1.50,
    images: ['/categories/farolas.png'],
    videos: [],
    is_active: true,
    status_text: 'Por agotarse'
  },
  {
    id: 'b0000004-0000-0000-0000-000000000004',
    sku: '3928',
    name: 'Defensas NMAX Planas V1, V2 y V3',
    slug: 'defensas-n-max-planas-v1v2v3-3928',
    price: 160000,
    discount_price: 120000,
    wholesale_price: 120000,
    stock_qty: 25,
    category: 'Defensas',
    brand: 'Nacional / MPR',
    rating: 5.0,
    reviews_count: 115,
    description: 'Defensas slider planas de protección lateral para Yamaha NMAX (versiones V1, V2 y V3). Estructura en tubería de acero al carbono de alta resistencia con punteras deslizadoras en polímero técnico que absorben el impacto y protegen carenajes.',
    length_mm: 420,
    width_mm: 280,
    height_mm: 140,
    package_details: 'Empaque con plástico termocontraíble y flejes protectores',
    cbm_pc: 0.016464,
    gross_weight_kg: 2.90,
    net_weight_kg: 2.60,
    images: ['/categories/defensas.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000005-0000-0000-0000-000000000005',
    sku: '2473',
    name: 'Defensas NMAX Largas V1, V2 y V3',
    slug: 'defensas-n-max-largas-v1v2v3-2473',
    price: 180000,
    discount_price: 120000,
    wholesale_price: 120000,
    stock_qty: 25,
    category: 'Defensas',
    brand: 'Nacional / MPR',
    rating: 5.0,
    reviews_count: 88,
    description: 'Defensas tubulares largas de máxima cobertura para scooter Yamaha NMAX V1, V2 y V3. Brindan protección integral para posapiés, piso y carenaje inferior en caídas y tráfico denso.',
    length_mm: 480,
    width_mm: 300,
    height_mm: 160,
    package_details: 'Empaque tubular reforzado con protección anticorrosión',
    cbm_pc: 0.023040,
    gross_weight_kg: 3.40,
    net_weight_kg: 3.10,
    images: ['/categories/defensas.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000006-0000-0000-0000-000000000006',
    sku: '170302',
    name: 'Espejos Retrovisores MT 03 / MT 07 / MT 09',
    slug: 'espejos-mt-03-07-09-170302',
    price: 70000,
    discount_price: 30000,
    wholesale_price: 30000,
    stock_qty: 100,
    category: 'Espejos',
    brand: 'Champion',
    rating: 5.0,
    reviews_count: 210,
    description: 'Juego de espejos retrovisores deportivos aerodinámicos estilo Yamaha MT Series (MT-03, MT-07, MT-09). Cristal antirreflejo convexo con visión panorámica y brazo articulado antirvibración.',
    length_mm: 280,
    width_mm: 140,
    height_mm: 80,
    package_details: 'Blíster plástico rígido sellado de fábrica con adaptadores incluidos',
    cbm_pc: 0.003136,
    gross_weight_kg: 0.75,
    net_weight_kg: 0.60,
    images: ['/categories/espejos.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000007-0000-0000-0000-000000000007',
    sku: '1703186',
    name: 'Espejos Retrovisores Duke 200 / 250 / 390',
    slug: 'espejos-duke-200-1703186',
    price: 50000,
    discount_price: 40000,
    wholesale_price: 40000,
    stock_qty: 50,
    category: 'Espejos',
    brand: 'Champion',
    rating: 4.9,
    reviews_count: 134,
    description: 'Par de espejos retrovisores diseño agresivo para KTM Duke 200, 250 y 390. Roscas de 10mm compatibles con la mayoría de motos naked y deportivas del mercado.',
    length_mm: 260,
    width_mm: 130,
    height_mm: 75,
    package_details: 'Caja expositora por par con protectores de cristal',
    cbm_pc: 0.002535,
    gross_weight_kg: 0.68,
    net_weight_kg: 0.55,
    images: ['/categories/espejos.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000008-0000-0000-0000-000000000008',
    sku: '190404',
    name: 'Espejos Retrovisores XT 660 / Enduro',
    slug: 'espejos-xt-660-190404',
    price: 50000,
    discount_price: 40000,
    wholesale_price: 40000,
    stock_qty: 30,
    category: 'Espejos',
    brand: 'Nacional / MPR',
    rating: 4.8,
    reviews_count: 77,
    description: 'Espejos retrovisores redondos de alta visibilidad para Yamaha XT 660, XTZ y motocicletas todo terreno. Mecanismo de articulación giratorio resistente a ramas y caídas en trocha.',
    length_mm: 250,
    width_mm: 120,
    height_mm: 80,
    package_details: 'Empaque individual por par en caja compacta',
    cbm_pc: 0.002400,
    gross_weight_kg: 0.65,
    net_weight_kg: 0.52,
    images: ['/categories/espejos.png'],
    videos: [],
    is_active: true,
    status_text: 'Por agotarse'
  },
  {
    id: 'b0000009-0000-0000-0000-000000000009',
    sku: '8489',
    name: 'Carenaje Completo Boxer CT 100',
    slug: 'carenaje-completo-boxer-ct100-8489',
    price: 100000,
    discount_price: 80000,
    wholesale_price: 80000,
    stock_qty: 10,
    category: 'Carenajes',
    brand: 'Duvox',
    rating: 4.9,
    reviews_count: 58,
    description: 'Kit de carenaje frontal completo con soporte de farola para Bajaj Boxer CT 100. Fabricado en plástico ABS virgen inyectado para evitar rajaduras por vibración y garantizar ensamble perfecto.',
    length_mm: 450,
    width_mm: 380,
    height_mm: 280,
    package_details: 'Caja de cartón corrugado reforzado para envíos nacionales',
    cbm_pc: 0.047880,
    gross_weight_kg: 2.20,
    net_weight_kg: 1.80,
    images: ['/categories/carenajes.png'],
    videos: [],
    is_active: true,
    status_text: 'Por agotarse'
  },
  {
    id: 'b0000010-0000-0000-0000-000000000010',
    sku: 'FAC2008N',
    name: 'Carenaje Completo Pulsar 180 / 220',
    slug: 'carenaje-completo-pulsar-180-fac2008n',
    price: 150000,
    discount_price: 125000,
    wholesale_price: 125000,
    stock_qty: 10,
    category: 'Carenajes',
    brand: 'Duvox',
    rating: 5.0,
    reviews_count: 82,
    description: 'Carenaje frontal deportivo con cúpula y soportes para Bajaj Pulsar 180 y 220. Acabado en pintura de alto brillo resistente al sol y calce directo con tornillos originales.',
    length_mm: 480,
    width_mm: 400,
    height_mm: 300,
    package_details: 'Caja de protección de doble pared con separadores de cartón',
    cbm_pc: 0.057600,
    gross_weight_kg: 2.60,
    net_weight_kg: 2.10,
    images: ['/categories/carenajes.png'],
    videos: [],
    is_active: true,
    status_text: 'Por agotarse'
  },
  {
    id: 'b0000011-0000-0000-0000-000000000011',
    sku: 'CSC3001N',
    name: 'Casco Integral MPR Racing Pro Certificado ECE/DOT',
    slug: 'casco-integral-mpr-racing-pro',
    price: 320000,
    discount_price: 285000,
    wholesale_price: 250000,
    stock_qty: 30,
    category: 'Cascos',
    brand: 'MPR Helmets',
    rating: 5.0,
    reviews_count: 114,
    description: 'Casco integral de alta gama con coraza aerodinámica en policarbonato avanzado, visor de liberación rápida con tratamiento anti-rayaduras y preparación Pinlock. Homologación internacional DOT y ECE 22.06.',
    length_mm: 360,
    width_mm: 270,
    height_mm: 270,
    package_details: 'Funda protectora en tela, manual y caja de embalaje con acolchado anti-golpes',
    cbm_pc: 0.026244,
    gross_weight_kg: 1.80,
    net_weight_kg: 1.45,
    images: ['/categories/cascos.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000012-0000-0000-0000-000000000012',
    sku: 'ACC4001N',
    name: 'Soporte Celular Aluminio Antivibración con Carga USB',
    slug: 'soporte-celular-aluminio-antivibracion',
    price: 85000,
    discount_price: 69900,
    wholesale_price: 55000,
    stock_qty: 45,
    category: 'Accesorios',
    brand: 'MPR Moto',
    rating: 4.9,
    reviews_count: 67,
    description: 'Soporte universal para manubrio y espejo retrovisor en aleación de aluminio CNC con amortiguadores de vibración para proteger cámaras ópticas de smartphones. Incluye puerto de carga rápida USB impermeable.',
    length_mm: 150,
    width_mm: 100,
    height_mm: 80,
    package_details: 'Caja compacta con llaves bristol y adaptadores de diámetro para manillar',
    cbm_pc: 0.001200,
    gross_weight_kg: 0.35,
    net_weight_kg: 0.28,
    images: ['/categories/accesorios.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000013-0000-0000-0000-000000000013',
    sku: 'REP5001N',
    name: 'Kit de Arrastre Reforzado Corona y Piñón Acero 1045',
    slug: 'kit-arrastre-reforzado-acero-1045',
    price: 180000,
    discount_price: 149000,
    wholesale_price: 125000,
    stock_qty: 28,
    category: 'Repuestos',
    brand: 'MPR Parts',
    rating: 5.0,
    reviews_count: 95,
    description: 'Kit de arrastre de alto rendimiento con corona dentada en acero al carbono 1045 tratado térmicamente, piñón de ataque templado y cadena dorada reforzada con o-rings de sellado anti-fricción.',
    length_mm: 260,
    width_mm: 260,
    height_mm: 50,
    package_details: 'Blíster termoformado y caja sellada con lubricante inicial de fábrica',
    cbm_pc: 0.003380,
    gross_weight_kg: 2.40,
    net_weight_kg: 2.10,
    images: ['/categories/repuestos.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000014-0000-0000-0000-000000000014',
    sku: 'LLT6001N',
    name: 'Llanta Sellomátic Deportiva Doble Propósito 110/80-17',
    slug: 'llanta-sellomatic-deportiva-doble-proposito',
    price: 245000,
    discount_price: 198000,
    wholesale_price: 175000,
    stock_qty: 22,
    category: 'Llantas',
    brand: 'MPR Grip',
    rating: 4.8,
    reviews_count: 73,
    description: 'Llanta sellomátic de tecnología radial con compuesto de sílice reforzado para máximo agarre en pavimento seco y húmedo, así como tracción confiable en vías destapadas.',
    length_mm: 600,
    width_mm: 600,
    height_mm: 110,
    package_details: 'Empaque perimetral plástico de protección industrial anti-deformación',
    cbm_pc: 0.039600,
    gross_weight_kg: 4.60,
    net_weight_kg: 4.30,
    images: ['/categories/llantas.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000015-0000-0000-0000-000000000015',
    sku: 'BAT7001N',
    name: 'Batería de Gel Libre Mantenimiento 12V 7Ah Alto CCA',
    slug: 'bateria-gel-libre-mantenimiento-12v-7ah',
    price: 135000,
    discount_price: 115000,
    wholesale_price: 95000,
    stock_qty: 35,
    category: 'Baterías',
    brand: 'MPR Power',
    rating: 5.0,
    reviews_count: 88,
    description: 'Batería sellada de electrolito gelificado libre de mantenimiento con alto poder de arranque en frío (CCA). Resistente a vibraciones intensas y diseñada para una vida útil extendida.',
    length_mm: 150,
    width_mm: 87,
    height_mm: 94,
    package_details: 'Caja individual reforzada con bornes y tornillería en bolsa sellada',
    cbm_pc: 0.001227,
    gross_weight_kg: 2.30,
    net_weight_kg: 2.15,
    images: ['/categories/baterias.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000016-0000-0000-0000-000000000016',
    sku: 'FRN8001N',
    name: 'Disco de Freno Delantero Ventilado Wave Racing',
    slug: 'disco-freno-delantero-ventilado-wave-racing',
    price: 165000,
    discount_price: 139000,
    wholesale_price: 110000,
    stock_qty: 35,
    category: 'Frenos',
    brand: 'MPR Brakes',
    rating: 5.0,
    reviews_count: 142,
    description: 'Disco de freno delantero con diseño lobulado Wave en acero inoxidable martensítico 420. Alta disipación térmica, resistencia a la fatiga en frenadas bruscas y máximo agarre con pastillas sinterizadas.',
    length_mm: 300,
    width_mm: 300,
    height_mm: 20,
    package_details: 'Caja rígida sellada con film protector anticorrosión',
    cbm_pc: 0.001800,
    gross_weight_kg: 1.15,
    net_weight_kg: 0.98,
    images: ['/categories/frenos.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  },
  {
    id: 'b0000017-0000-0000-0000-000000000017',
    sku: 'MNT9001N',
    name: 'Kit Mantenimiento: Aceite Sintético 4T 10W-40 + Lubricante Cadena',
    slug: 'kit-mantenimiento-aceite-sintetico-4t-lubricante-cadena',
    price: 95000,
    discount_price: 79900,
    wholesale_price: 65000,
    stock_qty: 40,
    category: 'Mantenimiento',
    brand: 'MPR Lube Pro',
    rating: 5.0,
    reviews_count: 98,
    description: 'Combo esencial de mantenimiento preventivo. Incluye 1 litro de aceite 100% sintético 4T 10W-40 API SN / JASO MA2 y aerosol de grasa blanca de litio de alta adherencia para cadenas de competición.',
    length_mm: 240,
    width_mm: 160,
    height_mm: 120,
    package_details: 'Caja termoencogible con sellos de seguridad anti-fuga',
    cbm_pc: 0.004608,
    gross_weight_kg: 1.65,
    net_weight_kg: 1.45,
    images: ['/categories/mantenimiento.png'],
    videos: [],
    is_active: true,
    status_text: 'Disponible'
  }
];

export const MOCK_COUPONS: Record<string, Coupon> = {
  MPR10: {
    id: 'c3333333-3333-3333-3333-333333333333',
    code: 'MPR10',
    discount_type: 'percentage',
    discount_value: 10,
    max_uses: 1000,
    current_uses: 0,
    is_active: true
  },
  RIDE10: {
    id: 'c1111111-1111-1111-1111-111111111111',
    code: 'RIDE10',
    discount_type: 'percentage',
    discount_value: 10,
    max_uses: 1000,
    current_uses: 0,
    is_active: true
  },
  LIME20: {
    id: 'c2222222-2222-2222-2222-222222222222',
    code: 'LIME20',
    discount_type: 'percentage',
    discount_value: 20,
    max_uses: 500,
    current_uses: 0,
    is_active: true
  }
};

export const LOCAL_STORAGE_COUPONS_KEY = 'mpr_coupons';

export const getLocalStoredCoupons = (): Coupon[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_COUPONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalStoredCoupons = (coupons: Coupon[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_COUPONS_KEY, JSON.stringify(coupons));
  } catch (e) {
    console.warn('Error saving coupons to localStorage:', e);
  }
};

export const fetchCoupons = async (): Promise<Coupon[]> => {
  const localCoupons = getLocalStoredCoupons();
  const defaultList: Coupon[] = Object.values(MOCK_COUPONS).map((c) => ({
    ...c,
    current_uses: 0,
  }));

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('coupons')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const map = new Map<string, Coupon>();
        data.forEach((c: any) => map.set(c.code.toUpperCase(), c as Coupon));
        localCoupons.forEach((c) => {
          if (!map.has(c.code.toUpperCase())) {
            map.set(c.code.toUpperCase(), c);
          }
        });
        return Array.from(map.values());
      }
    } catch (err) {
      console.warn('Error fetching coupons from Supabase:', err);
    }
  }

  const map = new Map<string, Coupon>();
  defaultList.forEach((c) => map.set(c.code.toUpperCase(), c));
  localCoupons.forEach((c) => map.set(c.code.toUpperCase(), c));
  return Array.from(map.values());
};

export const saveCoupon = async (couponData: Partial<Coupon>): Promise<Coupon | null> => {
  const code = (couponData.code || '').trim().toUpperCase();
  if (!code) return null;

  const newCoupon: Coupon = {
    id: couponData.id || `c-${Date.now()}`,
    code,
    discount_type: couponData.discount_type || 'percentage',
    discount_value: couponData.discount_value || 0,
    max_uses: couponData.max_uses || 1000,
    current_uses: couponData.current_uses || 0,
    is_active: couponData.is_active ?? true,
    expires_at: couponData.expires_at || null,
  };

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('coupons')
        .upsert(
          {
            code: newCoupon.code,
            discount_type: newCoupon.discount_type,
            discount_value: newCoupon.discount_value,
            max_uses: newCoupon.max_uses,
            current_uses: newCoupon.current_uses,
            is_active: newCoupon.is_active,
            expires_at: newCoupon.expires_at,
          },
          { onConflict: 'code' }
        )
        .select()
        .single();

      if (!error && data) {
        newCoupon.id = data.id;
      }
    } catch (err) {
      console.warn('Error saving coupon to Supabase:', err);
    }
  }

  const current = getLocalStoredCoupons();
  const filtered = current.filter((c) => c.code.toUpperCase() !== code);
  saveLocalStoredCoupons([newCoupon, ...filtered]);

  return newCoupon;
};

export const incrementCouponUsage = async (code: string): Promise<void> => {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return;

  if (isSupabaseConfigured()) {
    try {
      await supabase.rpc('increment_coupon_uses', { p_coupon_code: cleanCode });
    } catch (e) {
      try {
        const { data } = await supabase
          .from('coupons')
          .select('current_uses')
          .eq('code', cleanCode)
          .single();
        if (data) {
          await supabase
            .from('coupons')
            .update({ current_uses: (data.current_uses || 0) + 1 })
            .eq('code', cleanCode);
        }
      } catch (err) {}
    }
  }

  const current = getLocalStoredCoupons();
  const updated = current.map((c) => {
    if (c.code.toUpperCase() === cleanCode) {
      return { ...c, current_uses: (c.current_uses || 0) + 1 };
    }
    return c;
  });
  saveLocalStoredCoupons(updated);
};

export const LOCAL_STORAGE_PRODUCTS_KEY = 'mpr_custom_products';
export const LOCAL_STORAGE_DELETED_KEY = 'mpr_deleted_products';

export const getLocalStoredProducts = (): Product[] => {
  if (typeof window === 'undefined') return [];
  const knownKeys = [
    LOCAL_STORAGE_PRODUCTS_KEY,
    'mpp_custom_products',
    'products',
    'custom_products',
    'ridez_products',
    'mpr_products'
  ];
  const list: Product[] = [];
  const seenSkus = new Set<string>();

  for (const key of knownKeys) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((p) => {
            if (p && (p.name || p.sku)) {
              const sku = (p.sku || '').trim();
              if (sku && !seenSkus.has(sku)) {
                seenSkus.add(sku);
                list.push(p);
              } else if (!sku && p.id && !list.some((x) => x.id === p.id)) {
                list.push(p);
              }
            }
          });
        }
      }
    } catch (e) {
      // ignore
    }
  }

  return list;
};

export const setLocalStoredProducts = (products: Product[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(products));
  } catch (e) {
    console.warn('Error saving products to localStorage:', e);
  }
};

export const getDeletedProductIds = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    let raw = localStorage.getItem(LOCAL_STORAGE_DELETED_KEY);
    if (!raw) {
      const legacyRaw = localStorage.getItem('mpp_deleted_products');
      if (legacyRaw) {
        raw = legacyRaw;
        localStorage.setItem(LOCAL_STORAGE_DELETED_KEY, legacyRaw);
      }
    }
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const markProductAsDeletedLocally = (id: string): void => {
  if (typeof window === 'undefined') return;
  try {
    const current = getDeletedProductIds();
    if (!current.includes(id)) {
      localStorage.setItem(LOCAL_STORAGE_DELETED_KEY, JSON.stringify([...current, id]));
    }
    const custom = getLocalStoredProducts().filter((p) => p.id !== id);
    setLocalStoredProducts(custom);
  } catch (e) {
    console.warn('Error marking product as deleted locally:', e);
  }
};

export const fetchProducts = async (): Promise<Product[]> => {
  const localCustom = getLocalStoredProducts();
  const deletedIds = getDeletedProductIds();

  // Helper to merge Supabase or initial catalog with local edits/creations
  const mergeWithLocal = (baseList: Product[]): Product[] => {
    const map = new Map<string, Product>();
    baseList.forEach((p) => {
      if (!deletedIds.includes(p.id)) {
        map.set(p.id, p);
      }
    });
    // Overlay local custom products (they take precedence or get added)
    localCustom.forEach((p) => {
      if (!deletedIds.includes(p.id)) {
        map.set(p.id, p);
      }
    });
    // Ensure all products display their real category photo if they were using the generic brake disc placeholder
    return Array.from(map.values()).map((p) => {
      if (!p.images || p.images.length === 0 || p.images[0] === '/mpr-brake-disc.png' || p.images[0] === '/mpp-brake-disc.png') {
        return {
          ...p,
          images: [getDefaultCategoryPhoto(p.category)],
        };
      }
      return p;
    });
  };

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (!error && data && data.length > 0) {
        return mergeWithLocal(data as Product[]);
      }
      if (error) {
        console.warn('Supabase fetch issue (using local fallback catalog):', error.message);
      }
    } catch (err) {
      console.warn('Supabase network error, fallback to initial products:', err);
    }
  }

  // Fallback to local catalog merged with user's saved products
  return mergeWithLocal(INITIAL_PRODUCTS);
};

export const validateCoupon = async (code: string): Promise<Coupon | null> => {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return null;

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('coupons')
        .select('*')
        .eq('code', cleanCode)
        .eq('is_active', true)
        .single();

      if (!error && data) {
        return data as Coupon;
      }
    } catch (err) {
      console.warn('Coupon lookup error in Supabase, checking fallback:', err);
    }
  }

  return MOCK_COUPONS[cleanCode] || null;
};

export const processCheckout = async (
  profileId: string,
  items: { product: Product; quantity: number }[],
  couponCode?: string,
  shippingAddress: any = {}
): Promise<CheckoutResult> => {
  if (isSupabaseConfigured()) {
    try {
      const payloadItems = items.map((i) => ({
        product_id: i.product.id,
        quantity: i.quantity,
      }));

      const { data, error } = await supabase.rpc('process_checkout', {
        p_profile_id: profileId,
        p_items: payloadItems,
        p_coupon_code: couponCode || null,
        p_shipping_address: shippingAddress,
      });

      if (error) {
        throw new Error(error.message);
      }

      return data as CheckoutResult;
    } catch (err: any) {
      console.warn('Supabase RPC process_checkout failed, executing fallback:', err);
      // If RPC fails or table not initialized yet, execute simulated atomic checkout
    }
  }

  // Simulated fallback transaction logic (Pessimistic-like lock and atomic reduction simulation)
  let subtotal = 0;
  for (const item of items) {
    if (item.product.stock_qty < item.quantity) {
      throw new Error(`Stock insuficiente para "${item.product.name}". Existencias: ${item.product.stock_qty}`);
    }
    const unitPrice = item.product.discount_price ?? item.product.price;
    subtotal += unitPrice * item.quantity;
  }

  let discountApplied = 0;
  if (couponCode) {
    const coupon = await validateCoupon(couponCode);
    if (coupon) {
      if (coupon.discount_type === 'percentage') {
        discountApplied = Math.round(subtotal * (coupon.discount_value / 100) * 100) / 100;
      } else {
        discountApplied = Math.min(subtotal, coupon.discount_value);
      }
    }
  }

  const totalAmount = Math.max(0, subtotal - discountApplied);
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  const orderNumber = `MPR-${dateStr}-${randomPart}`;
  const orderId = crypto.randomUUID ? crypto.randomUUID() : 'simulated-' + Date.now();

  const newOrder = {
    id: orderId,
    order_number: orderNumber,
    profile_id: profileId,
    status: 'pending',
    subtotal: Math.round(subtotal * 100) / 100,
    discount_applied: discountApplied,
    total_amount: Math.round(totalAmount * 100) / 100,
    invoice_status: 'generated',
    payment_status: shippingAddress.payment_method === 'bold' ? 'pending' : 'paid_in_full',
    shipping_address: shippingAddress,
    created_at: new Date().toISOString(),
    order_items: items.map((i, idx) => ({
      id: `item-${idx + 1}-${Date.now()}`,
      product_sku: i.product.sku,
      quantity: i.quantity,
      unit_price: i.product.discount_price ?? i.product.price,
      total_price: (i.product.discount_price ?? i.product.price) * i.quantity,
      product: i.product,
    })),
  };

  saveLocalOrder(newOrder);

  if (couponCode) {
    incrementCouponUsage(couponCode).catch((e) => console.warn('Could not increment coupon uses:', e));
  }

  return {
    success: true,
    order_id: orderId,
    order_number: orderNumber,
    subtotal: Math.round(subtotal * 100) / 100,
    discount_applied: discountApplied,
    total_amount: Math.round(totalAmount * 100) / 100,
    message: '¡Pedido procesado con éxito!',
  };
};

export const LOCAL_STORAGE_ORDERS_KEY = 'mpr_local_orders';

export const getLocalOrders = (): any[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalOrder = (order: any): void => {
  if (typeof window === 'undefined') return;
  try {
    const current = getLocalOrders();
    const filtered = current.filter((o) => o.order_number !== order.order_number);
    localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify([order, ...filtered]));
  } catch (e) {
    console.warn('Error saving order to localStorage:', e);
  }
};

export const markOrderPaid = (orderNumber: string): void => {
  if (typeof window === 'undefined') return;
  try {
    const orders = getLocalOrders();
    const updated = orders.map((o) => {
      if (o.order_number === orderNumber) {
        return {
          ...o,
          payment_status: 'paid_in_full',
          status: 'processing',
          payment_date: new Date().toISOString(),
        };
      }
      return o;
    });
    localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Error marking order paid:', e);
  }
};

// ==============================================================================
// SERVICIOS DEL PANEL DE ADMINISTRACIÓN (INVENTARIO, PEDIDOS, STORAGE)
// ==============================================================================

export const fetchOrders = async (): Promise<any[]> => {
  const localOrders = getLocalOrders();

  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          order_items (*)
        `)
        .order('created_at', { ascending: false });

      if (!error && data) {
        // Merge any local orders not yet in Supabase
        const remoteIds = new Set(data.map((o: any) => o.order_number));
        const uncommittedLocal = localOrders.filter((o) => !remoteIds.has(o.order_number));
        return [...uncommittedLocal, ...data];
      }
    } catch (err) {
      console.warn('Error fetching orders from Supabase:', err);
    }
  }

  // Only return real orders placed by the user (no fake hardcoded demo orders)
  return localOrders;
};

export const updateOrderStatus = async (orderId: string, status: string): Promise<boolean> => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);

      if (!error) return true;
    } catch (err) {
      console.warn('Error updating order status in Supabase:', err);
    }
  }
  return true;
};

export const isValidUUID = (id?: string): boolean => {
  if (!id) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
};

export const generateUUID = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    try {
      return crypto.randomUUID();
    } catch (e) {
      // fallback to RFC4122 v4
    }
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const syncLocalProductsToSupabase = async (): Promise<{
  syncedCount: number;
  errors: string[];
}> => {
  if (!isSupabaseConfigured()) {
    console.warn('[Sync] Supabase no está configurado');
    return { syncedCount: 0, errors: ['Supabase no está configurado'] };
  }

  const localList = getLocalStoredProducts();
  if (localList.length === 0) {
    return { syncedCount: 0, errors: [] };
  }

  console.log(`[Sync] Iniciando sincronización de ${localList.length} producto(s) locales...`);

  let syncedCount = 0;
  const errors: string[] = [];
  const updatedLocalList: Product[] = [];

  for (const item of localList) {
    try {
      const cleanSku = (item.sku || `MPR-${Date.now().toString().slice(-4)}`).trim();
      const cleanName = (item.name || 'Producto MPR').trim();
      const baseSlug = (item.slug || cleanName)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      const cleanSlug = baseSlug || `producto-${Date.now().toString().slice(-4)}`;

      // Verificar si ya existe este SKU en la base de datos de Supabase
      const { data: existingBySku } = await supabase
        .from('products')
        .select('id, sku, slug')
        .eq('sku', cleanSku)
        .maybeSingle();

      const targetId = existingBySku?.id || (isValidUUID(item.id) ? item.id! : generateUUID());

      const cleanedSpecs = normalizeTechSpecs(item.dimensions);
      const payload: any = {
        id: targetId,
        sku: cleanSku,
        name: cleanName,
        slug: existingBySku?.slug || cleanSlug,
        price: Number(item.price) || 0,
        discount_price: item.discount_price ? Number(item.discount_price) : null,
        wholesale_price: item.wholesale_price ? Number(item.wholesale_price) : null,
        stock_qty: Number(item.stock_qty) || 0,
        category: item.category || 'Repuestos',
        brand: item.brand || 'MPR',
        status_text: item.status_text || 'Disponible',
        is_active: item.is_active !== false,
        images:
          item.images && item.images.length > 0
            ? item.images
            : [getDefaultCategoryPhoto(item.category || 'Repuestos')],
        videos: item.videos || [],
        description: item.description || '',
        length_mm: item.length_mm ? Number(item.length_mm) : null,
        width_mm: item.width_mm ? Number(item.width_mm) : null,
        height_mm: item.height_mm ? Number(item.height_mm) : null,
        package_details: item.package_details || null,
        gross_weight_kg: item.gross_weight_kg ? Number(item.gross_weight_kg) : null,
        net_weight_kg: item.net_weight_kg ? Number(item.net_weight_kg) : null,
        dimensions: cleanedSpecs,
        materials: cleanedSpecs?.tech_features || item.materials || [],
        warranty: item.warranty?.trim() || null,
        shipping_returns_info: item.shipping_returns_info?.trim() || null,
        rating: item.rating || 5.0,
        reviews_count: item.reviews_count || 1,
      };

      if (existingBySku) {
        // Actualizar el producto existente en Supabase
        const { error: updErr } = await supabase
          .from('products')
          .update(payload)
          .eq('id', existingBySku.id);
        if (updErr) {
          throw new Error(updErr.message);
        }
      } else {
        // Insertar nuevo producto en Supabase
        const { error: insErr } = await supabase
          .from('products')
          .insert(payload);
        if (insErr) {
          // Si hubo colisión de slug, añadir sufijo aleatorio y reintentar
          if (insErr.message?.includes('slug')) {
            payload.slug = `${cleanSlug}-${Math.random().toString(36).substring(2, 6)}`;
            const { error: retryErr } = await supabase.from('products').insert(payload);
            if (retryErr) throw new Error(retryErr.message);
          } else {
            throw new Error(insErr.message);
          }
        }
      }

      console.log(`[Sync] Sincronizado exitosamente: ${cleanName} (${cleanSku})`);
      syncedCount++;
      updatedLocalList.push(payload);
    } catch (err: any) {
      console.warn(`[Sync] Error sincronizando ${item.name || item.sku}:`, err.message);
      errors.push(`${item.name || item.sku}: ${err.message}`);
      updatedLocalList.push(item);
    }
  }

  setLocalStoredProducts(updatedLocalList);
  return { syncedCount, errors };
};

export const saveProduct = async (
  product: Partial<Product>
): Promise<{ success: boolean; data?: any; error?: string; warning?: string }> => {
  const cleanSku = (product.sku || `MPR-${Math.floor(100000 + Math.random() * 900000)}`).trim();
  const cleanName = (product.name || 'Nuevo Producto MPR').trim();
  const baseSlug = (product.slug || cleanName)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  let cleanSlug = baseSlug || `producto-${Date.now().toString().slice(-4)}`;

  let targetId: string = isValidUUID(product.id) ? product.id! : '';

  // 1. Guardar primero directamente en Supabase si está configurado
  if (isSupabaseConfigured()) {
    try {
      // Verificar si ya existe este SKU en la base de datos de Supabase
      const { data: existingBySku } = await supabase
        .from('products')
        .select('id, name, sku, slug')
        .eq('sku', cleanSku)
        .maybeSingle();

      if (existingBySku) {
        // Si el SKU existe y el producto que estamos editando tiene un ID diferente, hay colisión
        if (targetId && existingBySku.id !== targetId) {
          return {
            success: false,
            error: `El SKU "${cleanSku}" ya está asignado al producto "${existingBySku.name}". Por favor utiliza un SKU único.`,
          };
        }
        // Si estamos editando este producto o venía sin ID/con ID local, adoptamos su ID oficial de Supabase
        targetId = existingBySku.id;
        cleanSlug = existingBySku.slug || cleanSlug;
      }

      if (!targetId) {
        targetId = generateUUID();
      }

      const cleanedSpecs = normalizeTechSpecs(product.dimensions);
      const fullProduct: Product = {
        id: targetId,
        sku: cleanSku,
        name: cleanName,
        slug: cleanSlug,
        price: Number(product.price) || 0,
        discount_price: product.discount_price ? Number(product.discount_price) : null,
        wholesale_price: product.wholesale_price ? Number(product.wholesale_price) : null,
        stock_qty: Number(product.stock_qty) || 0,
        category: product.category || 'Repuestos',
        brand: product.brand || 'MPR',
        status_text: product.status_text || 'Disponible',
        is_active: product.is_active !== false,
        images:
          product.images && product.images.length > 0
            ? product.images
            : ['/categories/repuestos.png'],
        videos: product.videos || [],
        description: product.description || '',
        length_mm: product.length_mm ? Number(product.length_mm) : null,
        width_mm: product.width_mm ? Number(product.width_mm) : null,
        height_mm: product.height_mm ? Number(product.height_mm) : null,
        package_details: product.package_details || null,
        gross_weight_kg: product.gross_weight_kg ? Number(product.gross_weight_kg) : null,
        net_weight_kg: product.net_weight_kg ? Number(product.net_weight_kg) : null,
        dimensions: cleanedSpecs,
        materials: cleanedSpecs?.tech_features || product.materials || [],
        warranty: product.warranty?.trim() || null,
        shipping_returns_info: product.shipping_returns_info?.trim() || null,
        rating: product.rating || 5.0,
        reviews_count: product.reviews_count || 1,
      };

      const { data, error } = await supabase
        .from('products')
        .upsert(fullProduct, { onConflict: 'id' })
        .select()
        .single();

      if (error) {
        if (error.message?.includes('products_sku_key')) {
          return {
            success: false,
            error: `El SKU "${cleanSku}" ya existe en el catálogo. Por favor utiliza un SKU diferente o único.`,
          };
        }
        console.error('Error guardando en Supabase:', error.message);
        return {
          success: false,
          error: `Error al guardar en Supabase: ${error.message}. Por favor verifica la conexión.`,
        };
      }

      // Sincronizar en memoria y cache local
      const localList = getLocalStoredProducts().filter(
        (p) => p.id !== fullProduct.id && p.sku !== fullProduct.sku
      );
      setLocalStoredProducts([fullProduct, ...localList]);

      const memIdx = INITIAL_PRODUCTS.findIndex(
        (p) => p.id === fullProduct.id || p.sku === fullProduct.sku
      );
      if (memIdx >= 0) {
        INITIAL_PRODUCTS[memIdx] = fullProduct;
      } else {
        INITIAL_PRODUCTS.unshift(fullProduct);
      }

      return { success: true, data: data || fullProduct };
    } catch (err: any) {
      console.error('Excepción al conectar con Supabase:', err);
      return {
        success: false,
        error: `Excepción de red con Supabase: ${err.message}`,
      };
    }
  }

  if (!targetId) {
    targetId = generateUUID();
  }

  const cleanedSpecs = normalizeTechSpecs(product.dimensions);
  const fullProduct: Product = {
    id: targetId,
    sku: cleanSku,
    name: cleanName,
    slug: cleanSlug,
    price: Number(product.price) || 0,
    discount_price: product.discount_price ? Number(product.discount_price) : null,
    wholesale_price: product.wholesale_price ? Number(product.wholesale_price) : null,
    stock_qty: Number(product.stock_qty) || 0,
    category: product.category || 'Repuestos',
    brand: product.brand || 'MPR',
    status_text: product.status_text || 'Disponible',
    is_active: product.is_active !== false,
    images:
      product.images && product.images.length > 0
        ? product.images
        : ['/categories/repuestos.png'],
    videos: product.videos || [],
    description: product.description || '',
    length_mm: product.length_mm ? Number(product.length_mm) : null,
    width_mm: product.width_mm ? Number(product.width_mm) : null,
    height_mm: product.height_mm ? Number(product.height_mm) : null,
    package_details: product.package_details || null,
    gross_weight_kg: product.gross_weight_kg ? Number(product.gross_weight_kg) : null,
    net_weight_kg: product.net_weight_kg ? Number(product.net_weight_kg) : null,
    dimensions: cleanedSpecs,
    materials: cleanedSpecs?.tech_features || product.materials || [],
    warranty: product.warranty?.trim() || null,
    shipping_returns_info: product.shipping_returns_info?.trim() || null,
    rating: product.rating || 5.0,
    reviews_count: product.reviews_count || 1,
  };

  // Fallback si Supabase no está configurado
  const localList = getLocalStoredProducts().filter(
    (p) => p.id !== fullProduct.id && p.sku !== fullProduct.sku
  );
  setLocalStoredProducts([fullProduct, ...localList]);

  const memIdx = INITIAL_PRODUCTS.findIndex(
    (p) => p.id === fullProduct.id || p.sku === fullProduct.sku
  );
  if (memIdx >= 0) {
    INITIAL_PRODUCTS[memIdx] = fullProduct;
  } else {
    INITIAL_PRODUCTS.unshift(fullProduct);
  }

  return { success: true, data: fullProduct };
};

export const deleteProduct = async (productId: string): Promise<boolean> => {
  markProductAsDeletedLocally(productId);

  const memIdx = INITIAL_PRODUCTS.findIndex((p) => p.id === productId);
  if (memIdx >= 0) {
    INITIAL_PRODUCTS.splice(memIdx, 1);
  }

  if (isSupabaseConfigured()) {
    try {
      await supabase
        .from('products')
        .update({ is_active: false })
        .eq('id', productId);
    } catch (err) {
      console.warn('Error deleting product in Supabase:', err);
    }
  }
  return true;
};

export interface UploadMediaResult {
  url: string;
  type: 'image' | 'video';
  fileName: string;
}

export const fileToDataUrl = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.onerror = () => {
      resolve(URL.createObjectURL(file));
    };
    reader.readAsDataURL(file);
  });
};

export const uploadProductMedia = async (file: File): Promise<UploadMediaResult | null> => {
  const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|ogg|m4v)$/i.test(file.name);
  const mediaType: 'image' | 'video' = isVideo ? 'video' : 'image';
  const folder = isVideo ? 'videos' : 'images';
  const fileExt = file.name.split('.').pop() || (isVideo ? 'mp4' : 'jpg');
  const cleanName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase.storage
        .from('products')
        .upload(cleanName, file, {
          contentType: file.type || (isVideo ? 'video/mp4' : 'image/jpeg'),
          cacheControl: '3600',
          upsert: true,
        });

      if (error) {
        console.warn('Supabase Storage notice (using persistent data format):', error.message);
        const dataUrl = await fileToDataUrl(file);
        return { url: dataUrl, type: mediaType, fileName: file.name };
      }

      const { data } = supabase.storage.from('products').getPublicUrl(cleanName);
      return { url: data.publicUrl, type: mediaType, fileName: file.name };
    } catch (err) {
      console.warn('Supabase Storage fallback (using persistent data format):', err);
      const dataUrl = await fileToDataUrl(file);
      return { url: dataUrl, type: mediaType, fileName: file.name };
    }
  }

  // Fallback when Supabase is not yet configured or offline
  const dataUrl = await fileToDataUrl(file);
  return { url: dataUrl, type: mediaType, fileName: file.name };
};

export const uploadProductImage = async (file: File): Promise<string | null> => {
  const res = await uploadProductMedia(file);
  return res ? res.url : null;
};

// Global debug helpers for browser console: mprSync() and mprGetLocal()
if (typeof window !== 'undefined') {
  (window as any).mprSync = syncLocalProductsToSupabase;
  (window as any).mprGetLocal = getLocalStoredProducts;
}

