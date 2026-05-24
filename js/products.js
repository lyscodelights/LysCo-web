/* ==========================================
   PRODUCTOS LYSCO — Base de datos central
   Modelo agrupado por secciones con popups
   ========================================== */

/* ===== OPCIONES DISPONIBLES ===== */
const CHOCOLATE_TYPES = ['Semi-amargo', 'Con leche', 'Blanco'];
const FLAVORS = ['Dulce de Leche', 'Menta', 'Frutilla', 'Arándanos'];
const SHAPES = ['Corazón', 'Cuadrado con relieve', 'Círculo (esfera)', 'Estrella'];

/* ===== PRECIO POR EXTRA ===== */
const EXTRA_BOMBON_PRICE = 1000;

/* ===== SECCIONES Y PRODUCTOS ===== */
const SECTIONS = [
    {
        id: 'bombones',
        title: 'Bombones',
        subtitle: 'Cajas artesanales para regalar o disfrutar',
        products: [
            {
                id: 'caja-x6',
                name: 'Caja x6',
                description: 'Seis bombones artesanales. Elegí tipo de chocolate y sabor.',
                price: 6500,
                image: 'images/Caja x6 esferas blancas.png',
                gallery: ['images/Caja x6 esferas blancas.png', 'images/Detalle esferas en plato teal.png'],
                badge: 'Más vendido',
                badgeColor: 'navy',
                type: 'standard',
                count: 6,
                category: 'bombones'
            },
            {
                id: 'caja-x12',
                name: 'Caja x12',
                description: 'Doce bombones artesanales. Ideal para regalar o compartir.',
                price: 10500,
                image: 'images/Caja x6 corazones blanconegro.png',
                gallery: ['images/Caja x6 corazones blanconegro.png', 'images/Detalle corazones blancos mármol.png'],
                badge: 'Mejor precio',
                badgeColor: 'teal',
                type: 'standard',
                count: 12,
                category: 'bombones'
            },
            {
                id: 'caja-personalizada',
                name: 'Caja Personalizada',
                description: 'Mezclá formas, chocolates y sabores a tu gusto.',
                priceX6: 7500,
                priceX12: 12500,
                image: 'images/Caja x6 mix con jarrón teal (alternativa).png',
                gallery: ['images/Caja x6 mix con jarrón teal (alternativa).png', 'images/Detalle cuadrados blancos relieve.png'],
                badge: 'A tu gusto',
                badgeColor: 'teal',
                type: 'custom',
                category: 'bombones'
            }
        ]
    },
    {
        id: 'barritas',
        title: 'Barritas',
        subtitle: 'Con relieve, artesanales, rellenas',
        products: [
            {
                id: 'barritas-x3',
                name: 'Pack x3 Barritas',
                description: 'Tres barritas con relieve. Elegí chocolate y sabor.',
                price: 6500,
                image: 'images/Las 3 barritas con relieves.png',
                gallery: ['images/Las 3 barritas con relieves.png'],
                type: 'standard',
                count: 3,
                category: 'barritas'
            },
            {
                id: 'barritas-x6',
                name: 'Pack x6 Barritas',
                description: 'Seis barritas con relieve. Elegí chocolate y sabor.',
                price: 12000,
                image: 'images/Las 3 barritas con relieves.png',
                gallery: ['images/Las 3 barritas con relieves.png'],
                type: 'standard',
                count: 6,
                category: 'barritas'
            },
            {
                id: 'barritas-x9',
                name: 'Pack x9 Barritas',
                description: 'Nueve barritas con relieve. Elegí chocolate y sabor.',
                price: 17000,
                image: 'images/Las 3 barritas con relieves.png',
                gallery: ['images/Las 3 barritas con relieves.png'],
                type: 'standard',
                count: 9,
                category: 'barritas'
            },
            {
                id: 'barritas-x12',
                name: 'Pack x12 Barritas',
                description: 'Doce barritas con relieve. Elegí chocolate y sabor.',
                price: 21500,
                image: 'images/Las 3 barritas con relieves.png',
                gallery: ['images/Las 3 barritas con relieves.png'],
                type: 'standard',
                count: 12,
                category: 'barritas'
            }
        ]
    },
    {
        id: 'otros',
        title: 'Otros',
        subtitle: 'Brownies, eventos y propuestas especiales',
        products: [
            {
                id: 'brownie-individual',
                name: 'Brownie Individual',
                description: 'Brownie artesanal de chocolate en caja individual con ventana corazón. Opción de sumarle pedacitos de chocolate dentro de la masa.',
                // EDITAR ACÁ EL PRECIO CUANDO LO TENGAS DEFINIDO:
                price: 0,
                image: 'images/Untitled design (1).png',
                gallery: ['images/Untitled design (1).png', 'images/Brownie en su caja.png', 'images/Brownie en plato.png'],
                badge: 'Novedad',
                badgeColor: 'teal',
                type: 'simple',
                category: 'otros',
                allowChocolateChunks: true
            },
            {
                id: 'cajas-evento',
                name: 'Cajas para eventos',
                description: 'Cajas personalizadas para cumpleaños, regalos corporativos o eventos especiales. Cantidad y diseño a coordinar.',
                price: null,
                priceLabel: 'A consultar',
                image: 'images/3 cajas LysCo cerradas (cercano).png',
                gallery: ['images/3 cajas LysCo cerradas (cercano).png', 'images/3 cajas LysCo cerradas (plano amplio).png'],
                badge: 'A medida',
                badgeColor: 'navy',
                type: 'consultation',
                category: 'otros'
            }
        ]
    }
];

/* ===== UTILIDADES ===== */

function formatPrice(price) {
    if (price === null || price === undefined) return 'A consultar';
    if (price === 0) return 'Próximamente';
    return '$' + price.toLocaleString('es-AR');
}

function getProductById(id) {
    for (const section of SECTIONS) {
        const product = section.products.find(p => p.id === id);
        if (product) return product;
    }
    return null;
}

function getAllProducts() {
    const all = [];
    SECTIONS.forEach(s => s.products.forEach(p => all.push(p)));
    return all;
}

// Export para uso global
window.LYSCO_SECTIONS = SECTIONS;
window.LYSCO_OPTIONS = {
    chocolateTypes: CHOCOLATE_TYPES,
    flavors: FLAVORS,
    shapes: SHAPES,
    extraBombonPrice: EXTRA_BOMBON_PRICE
};
window.LYSCO_UTILS = { formatPrice, getProductById, getAllProducts };
