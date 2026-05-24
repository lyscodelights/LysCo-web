/* ==========================================
   PÁGINA DEL CARRITO
   Renderizar items, formulario, generar link WhatsApp
   ========================================== */

const CartPage = {
    init() {
        this.render();
        this.bindForm();
    },
    
    render() {
        const items = window.LYSCO_CART.items;
        const container = document.getElementById('cartItems');
        const summary = document.getElementById('cartSummary');
        
        if (!container) return;
        
        if (items.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <div class="cart-empty-icon">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <path d="M6 6h4l5 24h22l4-16H12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <circle cx="18" cy="40" r="2" fill="currentColor"/>
                            <circle cx="34" cy="40" r="2" fill="currentColor"/>
                        </svg>
                    </div>
                    <h3>Tu carrito está vacío</h3>
                    <p>Pasá por el catálogo y encontrá lo que más te tiente.</p>
                    <a href="index.html" class="btn btn-primary">
                        Ver productos
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                </div>
            `;
            if (summary) summary.style.display = 'none';
            return;
        }
        
        if (summary) summary.style.display = 'block';
        
        container.innerHTML = items.map(item => this.renderItem(item)).join('');
        this.renderTotals();
        this.bindItemEvents();
    },
    
    renderItem(item) {
        const optionsHTML = this.buildOptionsHTML(item.options);
        const subtotal = item.finalPrice * item.quantity;
        
        return `
            <article class="cart-item" data-uid="${item.uid}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <div class="cart-item-options">${optionsHTML}</div>
                    <div class="cart-item-price">$${subtotal.toLocaleString('es-AR')}</div>
                </div>
                <div class="cart-item-actions">
                    <div class="qty-selector">
                        <button class="qty-btn" data-action="decrease" data-uid="${item.uid}" aria-label="Disminuir">
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                                <path d="M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                        </button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" data-action="increase" data-uid="${item.uid}" aria-label="Aumentar">
                            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                                <path d="M7 3V11M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                    <button class="cart-item-remove" data-uid="${item.uid}">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        Quitar
                    </button>
                </div>
            </article>
        `;
    },
    
    buildOptionsHTML(options) {
        if (!options) return '';
        const parts = [];
        
        if (options.chocolate) parts.push(`<span>Chocolate: <strong>${options.chocolate}</strong></span>`);
        if (options.flavor) parts.push(`<span>Sabor: <strong>${options.flavor}</strong></span>`);
        if (options.size) parts.push(`<span>Tamaño: <strong>${options.size}</strong></span>`);
        if (options.customRequest) parts.push(`<span><em>"${options.customRequest}"</em></span>`);
        if (options.chocolateChunks) parts.push(`<span>Con pedacitos de chocolate</span>`);
        
        return parts.join(' · ') || '<span>Estándar</span>';
    },
    
    renderTotals() {
        const total = window.LYSCO_CART.getTotalPrice();
        const totalEl = document.getElementById('cartTotal');
        if (totalEl) {
            totalEl.textContent = '$' + total.toLocaleString('es-AR');
        }
    },
    
    bindItemEvents() {
        document.querySelectorAll('.qty-btn[data-uid]').forEach(btn => {
            btn.addEventListener('click', () => {
                const uid = btn.dataset.uid;
                const action = btn.dataset.action;
                const item = window.LYSCO_CART.items.find(i => i.uid === uid);
                if (!item) return;
                
                let qty = item.quantity;
                if (action === 'increase') qty++;
                if (action === 'decrease') qty--;
                
                window.LYSCO_CART.updateQuantity(uid, qty);
                this.render();
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const uid = btn.dataset.uid;
                window.LYSCO_CART.remove(uid);
                this.render();
            });
        });
    },
    
    bindForm() {
        const form = document.getElementById('cartForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const items = window.LYSCO_CART.items;
            if (items.length === 0) {
                window.LYSCO_TOAST('Tu carrito está vacío');
                return;
            }
            
            const formData = new FormData(form);
            const customerData = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                deliveryType: formData.get('deliveryType'),
                address: formData.get('address'),
                date: formData.get('date'),
                notes: formData.get('notes')
            };
            
            const link = window.LYSCO_CART.generateWhatsAppLink(customerData);
            window.open(link, '_blank');
        });
        
        // Toggle del campo de zona según modalidad
        const deliveryRadios = form.querySelectorAll('input[name="deliveryType"]');
        const addressGroup = document.getElementById('addressGroup');
        
        deliveryRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (addressGroup) {
                    addressGroup.style.display = e.target.value === 'entrega' ? 'block' : 'none';
                }
            });
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    CartPage.init();
});
