/* ==========================================
   CATÁLOGO LYSCO — Renderizado por secciones
   ========================================== */

const Catalog = {
    init() {
        this.renderSections();
    },
    
    renderSections() {
        const container = document.getElementById('sectionsContainer');
        if (!container) return;
        
        const sections = window.LYSCO_SECTIONS;
        
        container.innerHTML = sections.map((section, idx) => `
            <section class="catalog-section" id="section-${section.id}">
                <div class="section-header">
                    <div class="section-header-content">
                        <span class="section-number">0${idx + 1}</span>
                        <h2 class="section-name">${section.title}</h2>
                        <p class="section-subtitle">${section.subtitle}</p>
                    </div>
                </div>
                <div class="section-products">
                    ${section.products.map(product => this.renderProductCard(product)).join('')}
                </div>
            </section>
        `).join('');
        
        this.bindCardEvents();
    },
    
    renderProductCard(product) {
        let priceDisplay = '';
        
        if (product.type === 'custom') {
            priceDisplay = `
                <span class="product-card-price-from">desde</span>
                <span class="product-card-price">${window.LYSCO_UTILS.formatPrice(product.priceX6)}</span>
            `;
        } else if (product.price === null) {
            priceDisplay = `<span class="product-card-price product-card-price-consult">${product.priceLabel}</span>`;
        } else if (product.price === 0) {
            priceDisplay = `<span class="product-card-price product-card-price-soon">Próximamente</span>`;
        } else {
            priceDisplay = `<span class="product-card-price">${window.LYSCO_UTILS.formatPrice(product.price)}</span>`;
        }
        
        const badge = product.badge 
            ? `<span class="product-card-badge ${product.badgeColor === 'teal' ? 'teal' : ''}">${product.badge}</span>`
            : '';
        
        return `
            <article class="product-card" data-product-id="${product.id}">
                <div class="product-card-image">
                    ${badge}
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-card-body">
                    <h3 class="product-card-name">${product.name}</h3>
                    <p class="product-card-desc">${product.description}</p>
                    <div class="product-card-footer">
                        <div class="product-card-price-wrap">
                            ${priceDisplay}
                        </div>
                        <span class="product-card-cta">
                            Ver opciones
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </span>
                    </div>
                </div>
            </article>
        `;
    },
    
    bindCardEvents() {
        document.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.dataset.productId;
                window.LYSCO_MODAL.open(id);
            });
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Catalog.init();
});
