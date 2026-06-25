export function formatCLP(value: number): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value)
}

export type Categoria =
  | 'Perforación'
  | 'Carguío'
  | 'Transporte'
  | 'Hidráulica'
  | 'Neumática'
  | 'Eléctrico'
  | 'Lubricación'
  | 'Filtros'
  | 'Correas y Cadenas'

export interface ItemInventario {
  id: string
  sku: string
  nombre: string
  categoria: Categoria
  marca: string
  bodega: string
  stock: number
  stockMinimo: number
  precioUnitario: number
}

export const inventario: ItemInventario[] = [
  {
    id: '1',
    sku: 'PRF-0142',
    nombre: 'Broca tricónica 12 1/4" rodamientos sellados',
    categoria: 'Perforación',
    marca: 'Atlas Copco',
    bodega: 'Bodega Central · Calama',
    stock: 18,
    stockMinimo: 8,
    precioUnitario: 4850000,
  },
  {
    id: '2',
    sku: 'PRF-0231',
    nombre: 'Barra de extensión MF T51 3.66 m',
    categoria: 'Perforación',
    marca: 'Sandvik',
    bodega: 'Bodega Central · Calama',
    stock: 5,
    stockMinimo: 12,
    precioUnitario: 720000,
  },
  {
    id: '3',
    sku: 'CRG-0098',
    nombre: 'Diente de balde cargador frontal serie K',
    categoria: 'Carguío',
    marca: 'Caterpillar',
    bodega: 'Taller Rajo · Chuquicamata',
    stock: 42,
    stockMinimo: 20,
    precioUnitario: 295000,
  },
  {
    id: '4',
    sku: 'CRG-0125',
    nombre: 'Pasador y bocina cucharón pala 994K',
    categoria: 'Carguío',
    marca: 'Caterpillar',
    bodega: 'Taller Rajo · Chuquicamata',
    stock: 3,
    stockMinimo: 6,
    precioUnitario: 1380000,
  },
  {
    id: '5',
    sku: 'TRN-0301',
    nombre: 'Neumático minero 40.00R57 OTR',
    categoria: 'Transporte',
    marca: 'Bridgestone',
    bodega: 'Patio Neumáticos · El Teniente',
    stock: 9,
    stockMinimo: 4,
    precioUnitario: 28500000,
  },
  {
    id: '6',
    sku: 'TRN-0344',
    nombre: 'Filtro de aire primario camión CAT 797F',
    categoria: 'Filtros',
    marca: 'Donaldson',
    bodega: 'Bodega Central · Calama',
    stock: 0,
    stockMinimo: 15,
    precioUnitario: 185000,
  },
  {
    id: '7',
    sku: 'HID-0512',
    nombre: 'Bomba hidráulica de pistones axiales 250 cc',
    categoria: 'Hidráulica',
    marca: 'Rexroth',
    bodega: 'Taller Hidráulico · Calama',
    stock: 6,
    stockMinimo: 3,
    precioUnitario: 6920000,
  },
  {
    id: '8',
    sku: 'HID-0530',
    nombre: 'Manguera hidráulica 4SH 1" alta presión (m)',
    categoria: 'Hidráulica',
    marca: 'Parker',
    bodega: 'Taller Hidráulico · Calama',
    stock: 240,
    stockMinimo: 120,
    precioUnitario: 32000,
  },
  {
    id: '9',
    sku: 'HID-0561',
    nombre: 'Sello de cilindro hidráulico de levante 200 mm',
    categoria: 'Hidráulica',
    marca: 'SKF',
    bodega: 'Taller Hidráulico · Calama',
    stock: 4,
    stockMinimo: 10,
    precioUnitario: 410000,
  },
  {
    id: '10',
    sku: 'NEU-0077',
    nombre: 'Válvula solenoide neumática 24V doble efecto',
    categoria: 'Neumática',
    marca: 'Festo',
    bodega: 'Bodega Central · Calama',
    stock: 28,
    stockMinimo: 10,
    precioUnitario: 168000,
  },
  {
    id: '11',
    sku: 'ELE-0203',
    nombre: 'Motor eléctrico trifásico 75 kW IP55',
    categoria: 'Eléctrico',
    marca: 'WEG',
    bodega: 'Bodega Eléctrica · El Teniente',
    stock: 2,
    stockMinimo: 3,
    precioUnitario: 3450000,
  },
  {
    id: '12',
    sku: 'ELE-0241',
    nombre: 'Variador de frecuencia 90 kW 480V',
    categoria: 'Eléctrico',
    marca: 'ABB',
    bodega: 'Bodega Eléctrica · El Teniente',
    stock: 7,
    stockMinimo: 4,
    precioUnitario: 5280000,
  },
  {
    id: '13',
    sku: 'ELE-0288',
    nombre: 'Cable de poder minero 8 AWG apantallado (m)',
    categoria: 'Eléctrico',
    marca: 'Nexans',
    bodega: 'Bodega Eléctrica · El Teniente',
    stock: 1500,
    stockMinimo: 500,
    precioUnitario: 9800,
  },
  {
    id: '14',
    sku: 'LUB-0019',
    nombre: 'Grasa EP2 litio complejo balde 16 kg',
    categoria: 'Lubricación',
    marca: 'Shell',
    bodega: 'Bodega Central · Calama',
    stock: 60,
    stockMinimo: 30,
    precioUnitario: 95000,
  },
  {
    id: '15',
    sku: 'LUB-0033',
    nombre: 'Aceite hidráulico ISO 68 tambor 208 L',
    categoria: 'Lubricación',
    marca: 'Mobil',
    bodega: 'Bodega Central · Calama',
    stock: 11,
    stockMinimo: 25,
    precioUnitario: 540000,
  },
  {
    id: '16',
    sku: 'FIL-0410',
    nombre: 'Filtro de combustible separador de agua',
    categoria: 'Filtros',
    marca: 'Fleetguard',
    bodega: 'Bodega Central · Calama',
    stock: 85,
    stockMinimo: 40,
    precioUnitario: 42000,
  },
  {
    id: '17',
    sku: 'FIL-0455',
    nombre: 'Filtro hidráulico de retorno 10 micrones',
    categoria: 'Filtros',
    marca: 'Hydac',
    bodega: 'Taller Hidráulico · Calama',
    stock: 7,
    stockMinimo: 20,
    precioUnitario: 78000,
  },
  {
    id: '18',
    sku: 'COR-0612',
    nombre: 'Correa transportadora EP630/4 ancho 1200 mm (m)',
    categoria: 'Correas y Cadenas',
    marca: 'Continental',
    bodega: 'Patio Correas · Chuquicamata',
    stock: 320,
    stockMinimo: 150,
    precioUnitario: 145000,
  },
  {
    id: '19',
    sku: 'COR-0640',
    nombre: 'Cadena de oruga excavadora 6090 paso 280 mm',
    categoria: 'Correas y Cadenas',
    marca: 'Berco',
    bodega: 'Taller Rajo · Chuquicamata',
    stock: 1,
    stockMinimo: 2,
    precioUnitario: 9650000,
  },
  {
    id: '20',
    sku: 'CRG-0167',
    nombre: 'Cuchilla de corte motonivelador 24 pies',
    categoria: 'Carguío',
    marca: 'Komatsu',
    bodega: 'Taller Rajo · Chuquicamata',
    stock: 14,
    stockMinimo: 6,
    precioUnitario: 320000,
  },
  {
    id: '21',
    sku: 'PRF-0260',
    nombre: 'Martillo de fondo DTH 8" alta frecuencia',
    categoria: 'Perforación',
    marca: 'Epiroc',
    bodega: 'Bodega Central · Calama',
    stock: 4,
    stockMinimo: 5,
    precioUnitario: 7450000,
  },
  {
    id: '22',
    sku: 'NEU-0091',
    nombre: 'Compresor de aire de pistón 500 L 10 bar',
    categoria: 'Neumática',
    marca: 'Ingersoll Rand',
    bodega: 'Bodega Central · Calama',
    stock: 3,
    stockMinimo: 2,
    precioUnitario: 2180000,
  },
  {
    id: '23',
    sku: 'TRN-0388',
    nombre: 'Amortiguador de suspensión camión rígido',
    categoria: 'Transporte',
    marca: 'Komatsu',
    bodega: 'Taller Rajo · Chuquicamata',
    stock: 6,
    stockMinimo: 8,
    precioUnitario: 4120000,
  },
  {
    id: '24',
    sku: 'ELE-0312',
    nombre: 'Sensor de proximidad inductivo M30 anti-polvo',
    categoria: 'Eléctrico',
    marca: 'Siemens',
    bodega: 'Bodega Eléctrica · El Teniente',
    stock: 52,
    stockMinimo: 20,
    precioUnitario: 86000,
  },
]

export type EstadoStock = 'agotado' | 'critico' | 'bajo' | 'normal'

export function estadoStock(item: ItemInventario): EstadoStock {
  if (item.stock === 0) return 'agotado'
  if (item.stock < item.stockMinimo * 0.5) return 'critico'
  if (item.stock < item.stockMinimo) return 'bajo'
  return 'normal'
}

export const estadoConfig: Record<
  EstadoStock,
  { label: string; tone: 'destructive' | 'warning' | 'ok' }
> = {
  agotado: { label: 'Agotado', tone: 'destructive' },
  critico: { label: 'Crítico', tone: 'destructive' },
  bajo: { label: 'Bajo mínimo', tone: 'warning' },
  normal: { label: 'Normal', tone: 'ok' },
}

export type RolUsuario =
  | 'Administrador'
  | 'Jefe de Bodega'
  | 'Operador'
  | 'Auditor'
  | 'Comprador'

export interface Usuario {
  id: string
  nombre: string
  email: string
  rol: RolUsuario
  bodega: string
  activo: boolean
  ultimoAcceso: string
}

export const roles: RolUsuario[] = [
  'Administrador',
  'Jefe de Bodega',
  'Operador',
  'Auditor',
  'Comprador',
]

export const usuariosIniciales: Usuario[] = [
  {
    id: 'u1',
    nombre: 'Ricardo Fuentes Aravena',
    email: 'rfuentes@maestranzasunidos.cl',
    rol: 'Administrador',
    bodega: 'Bodega Central · Calama',
    activo: true,
    ultimoAcceso: 'Hace 12 min',
  },
  {
    id: 'u2',
    nombre: 'Carolina Pizarro Núñez',
    email: 'cpizarro@maestranzasunidos.cl',
    rol: 'Jefe de Bodega',
    bodega: 'Taller Rajo · Chuquicamata',
    activo: true,
    ultimoAcceso: 'Hace 1 h',
  },
  {
    id: 'u3',
    nombre: 'Sebastián Rojas Maldonado',
    email: 'srojas@maestranzasunidos.cl',
    rol: 'Operador',
    bodega: 'Taller Hidráulico · Calama',
    activo: true,
    ultimoAcceso: 'Hace 3 h',
  },
  {
    id: 'u4',
    nombre: 'María José Tapia Vega',
    email: 'mjtapia@maestranzasunidos.cl',
    rol: 'Comprador',
    bodega: 'Bodega Central · Calama',
    activo: true,
    ultimoAcceso: 'Ayer',
  },
  {
    id: 'u5',
    nombre: 'Jorge Henríquez Salas',
    email: 'jhenriquez@maestranzasunidos.cl',
    rol: 'Auditor',
    bodega: 'Bodega Eléctrica · El Teniente',
    activo: false,
    ultimoAcceso: 'Hace 8 días',
  },
  {
    id: 'u6',
    nombre: 'Daniela Contreras Lobos',
    email: 'dcontreras@maestranzasunidos.cl',
    rol: 'Operador',
    bodega: 'Patio Correas · Chuquicamata',
    activo: true,
    ultimoAcceso: 'Hace 5 h',
  },
  {
    id: 'u7',
    nombre: 'Andrés Villarroel Pérez',
    email: 'avillarroel@maestranzasunidos.cl',
    rol: 'Jefe de Bodega',
    bodega: 'Patio Neumáticos · El Teniente',
    activo: true,
    ultimoAcceso: 'Hace 2 h',
  },
]

export interface MovimientoReporte {
  fecha: string
  sku: string
  descripcion: string
  tipo: 'Entrada' | 'Salida' | 'Ajuste'
  cantidad: number
  bodega: string
  responsable: string
  valor: number
}

export const movimientos: MovimientoReporte[] = [
  {
    fecha: '2026-06-24',
    sku: 'TRN-0344',
    descripcion: 'Filtro de aire primario CAT 797F',
    tipo: 'Salida',
    cantidad: 12,
    bodega: 'Bodega Central · Calama',
    responsable: 'S. Rojas',
    valor: 2220000,
  },
  {
    fecha: '2026-06-24',
    sku: 'TRN-0301',
    descripcion: 'Neumático minero 40.00R57 OTR',
    tipo: 'Entrada',
    cantidad: 4,
    bodega: 'Patio Neumáticos · El Teniente',
    responsable: 'A. Villarroel',
    valor: 114000000,
  },
  {
    fecha: '2026-06-23',
    sku: 'LUB-0033',
    descripcion: 'Aceite hidráulico ISO 68 tambor 208 L',
    tipo: 'Salida',
    cantidad: 8,
    bodega: 'Bodega Central · Calama',
    responsable: 'C. Pizarro',
    valor: 4320000,
  },
  {
    fecha: '2026-06-23',
    sku: 'CRG-0098',
    descripcion: 'Diente de balde cargador frontal serie K',
    tipo: 'Entrada',
    cantidad: 20,
    bodega: 'Taller Rajo · Chuquicamata',
    responsable: 'M.J. Tapia',
    valor: 5900000,
  },
  {
    fecha: '2026-06-22',
    sku: 'HID-0512',
    descripcion: 'Bomba hidráulica de pistones axiales 250 cc',
    tipo: 'Salida',
    cantidad: 1,
    bodega: 'Taller Hidráulico · Calama',
    responsable: 'S. Rojas',
    valor: 6920000,
  },
  {
    fecha: '2026-06-22',
    sku: 'ELE-0203',
    descripcion: 'Motor eléctrico trifásico 75 kW IP55',
    tipo: 'Ajuste',
    cantidad: -1,
    bodega: 'Bodega Eléctrica · El Teniente',
    responsable: 'J. Henríquez',
    valor: -3450000,
  },
  {
    fecha: '2026-06-21',
    sku: 'COR-0612',
    descripcion: 'Correa transportadora EP630/4 1200 mm',
    tipo: 'Salida',
    cantidad: 80,
    bodega: 'Patio Correas · Chuquicamata',
    responsable: 'D. Contreras',
    valor: 11600000,
  },
  {
    fecha: '2026-06-21',
    sku: 'FIL-0410',
    descripcion: 'Filtro de combustible separador de agua',
    tipo: 'Entrada',
    cantidad: 50,
    bodega: 'Bodega Central · Calama',
    responsable: 'M.J. Tapia',
    valor: 2100000,
  },
  {
    fecha: '2026-06-20',
    sku: 'PRF-0142',
    descripcion: 'Broca tricónica 12 1/4" rodamientos sellados',
    tipo: 'Salida',
    cantidad: 3,
    bodega: 'Bodega Central · Calama',
    responsable: 'C. Pizarro',
    valor: 14550000,
  },
  {
    fecha: '2026-06-20',
    sku: 'LUB-0019',
    descripcion: 'Grasa EP2 litio complejo balde 16 kg',
    tipo: 'Entrada',
    cantidad: 40,
    bodega: 'Bodega Central · Calama',
    responsable: 'A. Villarroel',
    valor: 3800000,
  },
]
