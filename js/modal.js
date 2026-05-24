/* ==========================================
   MODAL DE PRODUCTO LYSCO
   Maneja popups con selección de opciones
   ========================================== */

const ProductModal = {
    currentProduct: null,
    currentState: {},
    
    init() {
        this.createModalElement();
        this.bindGlobalEvents();
    },
    
    createModalElement() {
        if (document.getElementById('productModal')) return;
        
        const modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content" role="dialog" aria-modal="true">
                <button class="modal-close" id="modalClose" aria-label="Cerrar">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
                <div class="modal-body" id="modalBody"></div>
            </div>
        `;
        document.body.appendChild(modal);
        
        document.getElementById('modalClose').addEventListener('click', () => this.close());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.close();
        });
    },
    
    bindGlobalEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    },
    
    open(productId) {
        const product = window.LYSCO_UTILS.getProductById(productId);
        if (!product) return;
        
        this.currentProduct = product;
        this.currentState = { quantity: 1, extras: 0 };
        
        this.render();
        
        const modal = document.getElementById('productModal');
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    },
    
    close() {
        const modal = document.getElementById('productModal');
        modal.classList.remove('open');
        document.body.style.overflow = '';
        this.currentProduct = null;
        this.currentState = {};
    },
    
    render() {
        const product = this.currentProduct;
        const body = document.getElementById('modalBody');
        
        if (product.type === 'standard') {
            body.innerHTML = this.renderStandard(product);
        } else if (product.type === 'custom') {
            body.innerHTML = this.renderCustom(product);
        } else if (product.type === 'simple') {
            body.innerHTML = this.renderSimple(product);
        } else if (product.type === 'consultation') {
            body.innerHTML = this.renderConsultation(product);
        }
        
        this.bindModalEvents();
    },
    
    renderStandard(product) {
        const options = window.LYSCO_OPTIONS;
        const isBarritas = product.category === 'barritas';
        const unitLabel = isBarritas ? 'barrita' : 'bombón';
        
        return `
            <div class="modal-grid">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <span class="modal-eyebrow">${product.category === 'bombones' ? 'Bombones' : 'Barritas'}</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-price" id="modalPrice">${window.LYSCO_UTILS.formatPrice(product.price)}</div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Tipo de chocolate</label>
                        <div class="modal-radios" data-option="chocolate">
                            ${options.chocolateTypes.map(type => `
                                <label class="modal-radio">
                                    <input type="radio" name="chocolate" value="${type}">
                                    <span>${type}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Sabor del relleno</label>
                        <div class="modal-radios" data-option="flavor">
                            ${options.flavors.map(flavor => `
                                <label class="modal-radio">
                                    <input type="radio" name="flavor" value="${flavor}">
                                    <span>${flavor}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Cantidad de cajas</label>
                        <div class="qty-selector modal-qty">
                            <button class="qty-btn" data-action="decrease" aria-label="Disminuir">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                            <span class="qty-value" id="qtyValue">1</span>
                            <button class="qty-btn" data-action="increase" aria-label="Aumentar">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M7 3V11M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                        </div>
                        <p class="modal-microcopy">
                            ¿Querés combinaciones distintas? Agregá una caja por cada combinación al carrito.
                        </p>
                    </div>
                    
                    <button class="btn btn-primary btn-full modal-add" id="modalAdd" disabled>
                        Elegí chocolate y sabor
                    </button>
                </div>
            </div>
        `;
    },
    
    renderCustom(product) {
        const options = window.LYSCO_OPTIONS;
        
        return `
            <div class="modal-grid">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <span class="modal-eyebrow">Bombones</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-price" id="modalPrice">Elegí un tamaño</div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Tamaño</label>
                        <div class="modal-radios" data-option="size">
                            <label class="modal-radio modal-radio-block">
                                <input type="radio" name="size" value="x6" data-price="${product.priceX6}">
                                <span>
                                    <strong>x6 bombones</strong>
                                    <em>${window.LYSCO_UTILS.formatPrice(product.priceX6)}</em>
                                </span>
                            </label>
                            <label class="modal-radio modal-radio-block">
                                <input type="radio" name="size" value="x12" data-price="${product.priceX12}">
                                <span>
                                    <strong>x12 bombones</strong>
                                    <em>${window.LYSCO_UTILS.formatPrice(product.priceX12)}</em>
                                </span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="modal-info-grid">
                        <div class="modal-info-col">
                            <span class="modal-info-title">Chocolates</span>
                            <ul class="modal-info-list">
                                ${options.chocolateTypes.map(t => `<li>${t}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="modal-info-col">
                            <span class="modal-info-title">Sabores</span>
                            <ul class="modal-info-list">
                                ${options.flavors.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="modal-info-col">
                            <span class="modal-info-title">Formas</span>
                            <ul class="modal-info-list">
                                ${options.shapes.map(s => `<li>${s}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label" for="customRequest">Contanos qué querés</label>
                        <textarea 
                            id="customRequest" 
                            class="textarea" 
                            placeholder="Ej: 3 corazones de chocolate semi-amargo con DDL y 3 cuadrados de chocolate blanco con frutilla"
                            rows="4"
                        ></textarea>
                    </div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Cantidad de cajas</label>
                        <div class="qty-selector modal-qty">
                            <button class="qty-btn" data-action="decrease" aria-label="Disminuir">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                            <span class="qty-value" id="qtyValue">1</span>
                            <button class="qty-btn" data-action="increase" aria-label="Aumentar">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M7 3V11M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    <button class="btn btn-primary btn-full modal-add" id="modalAdd" disabled>
                        Completá tamaño y descripción
                    </button>
                </div>
            </div>
        `;
    },
    
    renderSimple(product) {
        const showChocolateChunks = product.allowChocolateChunks;
        
        return `
            <div class="modal-grid">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <span class="modal-eyebrow">${product.category === 'otros' ? 'Otros' : product.category}</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-price" id="modalPrice">${window.LYSCO_UTILS.formatPrice(product.price)}</div>
                    
                    ${showChocolateChunks ? `
                        <div class="modal-option-group">
                            <label class="modal-checkbox">
                                <input type="checkbox" id="chocolateChunks">
                                <span>Con pedacitos de chocolate dentro</span>
                            </label>
                        </div>
                    ` : ''}
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label">Cantidad</label>
                        <div class="qty-selector modal-qty">
                            <button class="qty-btn" data-action="decrease" aria-label="Disminuir">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                            <span class="qty-value" id="qtyValue">1</span>
                            <button class="qty-btn" data-action="increase" aria-label="Aumentar">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M7 3V11M3 7H11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    <button class="btn btn-primary btn-full modal-add" id="modalAdd" ${product.price === 0 ? 'disabled' : ''}>
                        ${product.price === 0 ? 'Próximamente' : 'Agregar al carrito'}
                    </button>
                </div>
            </div>
        `;
    },
    
    renderConsultation(product) {
        return `
            <div class="modal-grid">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <span class="modal-eyebrow">Consulta</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-price modal-price-consult">${product.priceLabel}</div>
                    
                    <div class="modal-option-group">
                        <label class="modal-option-label" for="consultRequest">Contanos qué necesitás</label>
                        <textarea 
                            id="consultRequest" 
                            class="textarea" 
                            placeholder="Ej: Para un cumpleaños de 20 personas, idealmente con bombones surtidos..."
                            rows="5"
                        ></textarea>
                    </div>
                    
                    <button class="btn btn-primary btn-full modal-consult" id="modalConsult">
                        Consultar por WhatsApp
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8H13M13 8L8 3M13 8L8 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    },
    
    bindModalEvents() {
        const product = this.currentProduct;
        
        // Radios (chocolate, flavor, size)
        document.querySelectorAll('.modal-radios input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const optionName = e.target.name;
                this.currentState[optionName] = e.target.value;
                
                // Si es tamaño en custom, actualizar precio
                if (optionName === 'size') {
                    const price = parseInt(e.target.dataset.price);
                    this.currentState.basePrice = price;
                    document.getElementById('modalPrice').textContent = window.LYSCO_UTILS.formatPrice(price);
                }
                
                this.updateAddButton();
            });
        });
        
        // Quantity buttons
        document.querySelectorAll('.modal-qty .qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                let qty = this.currentState.quantity || 1;
                
                if (action === 'increase' && qty < 20) qty++;
                if (action === 'decrease' && qty > 1) qty--;
                
                this.currentState.quantity = qty;
                document.getElementById('qtyValue').textContent = qty;
            });
        });
        
        // Textarea custom
        const customRequest = document.getElementById('customRequest');
        if (customRequest) {
            customRequest.addEventListener('input', (e) => {
                this.currentState.customRequest = e.target.value.trim();
                this.updateAddButton();
            });
        }
        
        // Checkbox chocolate chunks
        const chunks = document.getElementById('chocolateChunks');
        if (chunks) {
            chunks.addEventListener('change', (e) => {
                this.currentState.chocolateChunks = e.target.checked;
            });
        }
        
        // Botón agregar
        const addBtn = document.getElementById('modalAdd');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.handleAdd());
        }
        
        // Botón consulta
        const consultBtn = document.getElementById('modalConsult');
        if (consultBtn) {
            consultBtn.addEventListener('click', () => this.handleConsult());
        }
    },
    
    updateAddButton() {
        const product = this.currentProduct;
        const btn = document.getElementById('modalAdd');
        if (!btn) return;
        
        let ready = false;
        let label = 'Agregar al carrito';
        
        if (product.type === 'standard') {
            ready = this.currentState.chocolate && this.currentState.flavor;
            if (!this.currentState.chocolate) {
                label = 'Elegí tipo de chocolate';
            } else if (!this.currentState.flavor) {
                label = 'Elegí un sabor';
            }
        } else if (product.type === 'custom') {
            const hasSize = this.currentState.size;
            const hasRequest = this.currentState.customRequest && this.currentState.customRequest.length > 5;
            ready = hasSize && hasRequest;
            
            if (!hasSize && !hasRequest) {
                label = 'Completá tamaño y descripción';
            } else if (!hasSize) {
                label = 'Elegí un tamaño';
            } else if (!hasRequest) {
                label = 'Describí tu caja';
            }
        }
        
        btn.disabled = !ready;
        btn.textContent = ready ? 'Agregar al carrito' : label;
    },
    
    handleAdd() {
        const product = this.currentProduct;
        const state = this.currentState;
        const qty = state.quantity || 1;
        
        let basePrice = product.price;
        if (product.type === 'custom') {
            basePrice = state.basePrice;
        }
        
        let cartItem = {
            productId: product.id,
            name: product.name,
            basePrice: basePrice,
            finalPrice: basePrice,
            quantity: qty,
            image: product.image,
            options: {}
        };
        
        if (product.type === 'standard') {
            cartItem.options.chocolate = state.chocolate;
            cartItem.options.flavor = state.flavor;
        } else if (product.type === 'custom') {
            cartItem.options.size = state.size;
            cartItem.options.customRequest = state.customRequest;
            cartItem.name = `${product.name} (${state.size})`;
        } else if (product.type === 'simple') {
            if (state.chocolateChunks) {
                cartItem.options.chocolateChunks = true;
            }
        }
        
        window.LYSCO_CART.add(cartItem);
        window.LYSCO_TOAST(`${product.name} agregado al carrito`);
        this.close();
    },
    
    handleConsult() {
        const product = this.currentProduct;
        const textarea = document.getElementById('consultRequest');
        const request = textarea ? textarea.value.trim() : '';
        
        const link = window.LYSCO_CART.generateConsultationLink(product.name, request);
        window.open(link, '_blank');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ProductModal.init();
});

window.LYSCO_MODAL = ProductModal;
