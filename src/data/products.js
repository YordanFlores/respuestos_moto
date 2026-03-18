/**
 * Datos de ejemplo para repuestos Honda - Perú
 * Sustituir por API o CMS en producción
 */

export const CATEGORIAS = [
  { id: 'frenos', nombre: 'Frenos', slug: 'frenos', icono: '🔧' },
  { id: 'motor', nombre: 'Motor', slug: 'motor', icono: '⚙️' },
  { id: 'suspension', nombre: 'Suspensión', slug: 'suspension', icono: '🛞' },
  { id: 'electricidad', nombre: 'Electricidad', slug: 'electricidad', icono: '⚡' },
  { id: 'accesorios', nombre: 'Accesorios', slug: 'accesorios', icono: '🪛' },
  { id: 'transmision', nombre: 'Transmisión', slug: 'transmision', icono: '🔩' },
]

export const MODELOS_MOTOS = [
  { id: 'cg150', nombre: 'CG 150', slug: 'cg-150' },
  { id: 'titan150', nombre: 'Titan 150', slug: 'titan-150' },
  { id: 'wave110', nombre: 'Wave 110', slug: 'wave-110' },
  { id: 'biz125', nombre: 'Biz 125', slug: 'biz-125' },
  { id: 'xr150', nombre: 'XR 150', slug: 'xr-150' },
  { id: 'cb190', nombre: 'CB 190', slug: 'cb-190' },
]

export const PRODUCTOS = [
  {
    id: '1',
    codigo: 'HON-001',
    nombre: 'Pastillas de freno delantero CG 150',
    categoria: 'frenos',
    modelos: ['cg-150', 'titan-150'],
    precio: 45.9,
    precioOferta: 38.9,
    enOferta: true,
    imagen: '/img/repuesto-freno.jpg',
    descripcion: 'Pastillas de freno delantero originales Honda para CG 150 y Titan 150. Máxima durabilidad y frenado seguro.',
  },
  {
    id: '2',
    codigo: 'HON-002',
    nombre: 'Filtro de aceite motor CG 150',
    categoria: 'motor',
    modelos: ['cg-150', 'wave-110'],
    precio: 28.5,
    precioOferta: null,
    enOferta: false,
    imagen: '/img/repuesto-filtro.jpg',
    descripcion: 'Filtro de aceite original Honda. Protege el motor y prolonga la vida útil.',
  },
  {
    id: '3',
    codigo: 'HON-003',
    nombre: 'Amortiguador trasero Wave 110',
    categoria: 'suspension',
    modelos: ['wave-110'],
    precio: 125.0,
    precioOferta: 99.0,
    enOferta: true,
    imagen: '/img/repuesto-amortiguador.jpg',
    descripcion: 'Amortiguador trasero original Honda Wave 110. Confort y estabilidad.',
  },
  {
    id: '4',
    codigo: 'HON-004',
    nombre: 'Batería 12V 5Ah Biz 125',
    categoria: 'electricidad',
    modelos: ['biz-125', 'wave-110'],
    precio: 89.0,
    precioOferta: null,
    enOferta: false,
    imagen: '/img/repuesto-bateria.jpg',
    descripcion: 'Batería original Honda 12V 5Ah. Arranque confiable en frío.',
  },
  {
    id: '5',
    codigo: 'HON-005',
    nombre: 'Embrague completo CG 150',
    categoria: 'transmision',
    modelos: ['cg-150', 'titan-150'],
    precio: 185.0,
    precioOferta: 159.0,
    enOferta: true,
    imagen: '/img/repuesto-embrague.jpg',
    descripcion: 'Kit de embrague completo original Honda. Incluye discos y muelles.',
  },
  {
    id: '6',
    codigo: 'HON-006',
    nombre: 'Cadena de distribución CG 150',
    categoria: 'motor',
    modelos: ['cg-150'],
    precio: 65.0,
    precioOferta: null,
    enOferta: false,
    imagen: '/img/repuesto-cadena.jpg',
    descripcion: 'Cadena de distribución de alta resistencia. Original Honda.',
  },
]

export const TESTIMONIOS = [
  { nombre: 'Carlos M.', ciudad: 'Lima', texto: 'Excelente atención y repuestos 100% originales. Mi CG 150 quedó como nueva.', estrellas: 5 },
  { nombre: 'María G.', ciudad: 'Arequipa', texto: 'Envío rápido a provincia. Los frenos que pedí llegaron en 2 días. Muy recomendable.', estrellas: 5 },
  { nombre: 'José L.', ciudad: 'Trujillo', texto: 'Precios justos y asesoría por WhatsApp muy útil. Compraré de nuevo.', estrellas: 5 },
]
