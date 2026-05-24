/* ==========================================
   CARRITO LYSCO
   Maneja agregar/quitar/persistir productos
   y generar el mensaje final de WhatsApp
   ========================================== */

const CART_STORAGE_KEY = 'lysco_cart';
const WHATSAPP_NUMBER = '5491154095537';

const Cart = {
    items: [],
    
    init() {
        this.load();
        this.updateUI();
    },
    
    /**
     * Validar que un item tenga la estructura mínima requerida
     */
    isValidItem(item) {
        return item 
            && typeof item === 'object'
            && item.uid 
            && item.name 
            && typeof item.finalPrice === 'number' 
            && !isNaN(item.finalPrice)
            && typeof item.quantity === 'number'
            && item.quantity > 0;
    },
    
    load() {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            const parsed = stored ? JSON.parse(stored) : [];
            
            // Filtrar items corruptos o de versiones anteriores
            this.items = Array.isArray(parsed) 
                ? parsed.filter(item => this.isValidItem(item))
                : [];
            
            // Si hubo limpieza, guardar la versión filtrada
            if (Array.isArray(parsed) && parsed.length !== this.items.length) {
                this.save();
            }
        } catch (e) {
            console.warn('Error cargando carrito, reseteando:', e);
            this.items = [];
            localStorage.removeItem(CART_STORAGE_KEY);
        }
    },
    
    save() {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
        } catch (e) {
            console.error('Error guardando carrito:', e);
        }
        this.updateUI();
    },
    
    /**
     * Agregar item al carrito
     * cartItem es un objeto con: { productId, name, basePrice, finalPrice, options, quantity }
     */
    add(cartItem) {
        // Validar antes de agregar
        if (!cartItem || !cartItem.name || typeof cartItem.finalPrice !== 'number' || isNaN(cartItem.finalPrice)) {
            console.warn('Intento de agregar item inválido:', cartItem);
            return false;
        }
        
        cartItem.uid = Date.now() + Math.random().toString(36).substr(2, 5);
        cartItem.quantity = cartItem.quantity || 1;
        this.items.push(cartItem);
        this.save();
        return true;
    },
    
    remove(uid) {
        this.items = this.items.filter(item => item.uid !== uid);
        this.save();
    },
    
    updateQuantity(uid, quantity) {
        if (quantity < 1) {
            this.remove(uid);
            return;
        }
        const item = this.items.find(i => i.uid === uid);
        if (item) {
            item.quantity = quantity;
            this.save();
        }
    },
    
    clear() {
        this.items = [];
        this.save();
    },
    
    getTotalItems() {
        return this.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
    },
    
    getTotalPrice() {
        return this.items.reduce((sum, item) => {
            return sum + (item.finalPrice * (item.quantity || 1));
        }, 0);
    },
    
    updateUI() {
        const countElements = document.querySelectorAll('.nav-cart-count');
        const totalItems = this.getTotalItems();
        
        countElements.forEach(el => {
            el.textContent = totalItems;
            if (totalItems === 0) {
                el.classList.add('hidden');
            } else {
                el.classList.remove('hidden');
            }
        });
    },
    
    /**
     * Genera el link de WhatsApp con el pedido pre-armado
     */
    generateWhatsAppLink(customerData = {}) {
        const total = this.getTotalPrice();
        
        let message = '*¡Hola LysCo!* 🍫\n\n';
        message += 'Quisiera hacer el siguiente pedido:\n\n';
        message += '━━━━━━━━━━━━━━━\n';
        
        this.items.forEach((item, i) => {
            message += `\n*${i + 1}. ${item.name}*\n`;
            
            if (item.options) {
                if (item.options.chocolate) {
                    message += `   Chocolate: ${item.options.chocolate}\n`;
                }
                if (item.options.flavor) {
                    message += `   Sabor: ${item.options.flavor}\n`;
                }
                if (item.options.size) {
                    message += `   Tamaño: ${item.options.size}\n`;
                }
                if (item.options.customRequest) {
                    message += `   Pedido custom: ${item.options.customRequest}\n`;
                }
                if (item.options.chocolateChunks) {
                    message += `   Con pedacitos de chocolate adentro\n`;
                }
                if (item.options.notes) {
                    message += `   Nota: ${item.options.notes}\n`;
                }
            }
            
            const qty = item.quantity || 1;
            const subtotal = item.finalPrice * qty;
            
            message += `   Cantidad: ${qty}\n`;
            message += `   Subtotal: $${subtotal.toLocaleString('es-AR')}\n`;
        });
        
        message += '\n━━━━━━━━━━━━━━━\n';
        message += `\n*TOTAL: $${total.toLocaleString('es-AR')}*\n\n`;
        
        // Datos del cliente
        if (customerData.name) {
            message += `\n*Mis datos:*\n`;
            message += `Nombre: ${customerData.name}\n`;
            
            if (customerData.phone) {
                message += `Teléfono: ${customerData.phone}\n`;
            }
            
            if (customerData.deliveryType === 'retiro') {
                message += `Modalidad: Retiro en Liniers\n`;
            } else if (customerData.deliveryType === 'entrega') {
                message += `Modalidad: Entrega a coordinar\n`;
                if (customerData.address) {
                    message += `Zona: ${customerData.address}\n`;
                }
            }
            
            if (customerData.date) {
                message += `Fecha deseada: ${customerData.date}\n`;
            }
            
            if (customerData.notes) {
                message += `\nComentarios: ${customerData.notes}\n`;
            }
        }
        
        message += '\n¡Gracias! Quedo a la espera. 💙';
        
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    },
    
    /**
     * Genera link de consulta directa (sin carrito)
     * Para productos tipo "Brownie" o "Cajas para eventos"
     */
    generateConsultationLink(productName, customRequest) {
        let message = '*¡Hola LysCo!* 🍫\n\n';
        message += `Quisiera consultar por: *${productName}*\n\n`;
        if (customRequest) {
            message += `${customRequest}\n\n`;
        }
        message += '¡Gracias!';
        
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    }
};

// Toast notification helper
function showToast(message, duration = 2800) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.innerHTML = `
            <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <span class="toast-message"></span>
        `;
        document.body.appendChild(toast);
    }
    
    toast.querySelector('.toast-message').textContent = message;
    toast.classList.add('show');
    
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Inicializar carrito cuando carga el DOM
document.addEventListener('DOMContentLoaded', () => {
    Cart.init();
});

// Export global
window.LYSCO_CART = Cart;
window.LYSCO_TOAST = showToast;
