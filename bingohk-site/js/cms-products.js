// CMS 数据加载和渲染
const ProductManager = {
  // 加载产品数据
  async loadProducts() {
    try {
      // 从 _data/products 目录加载所有产品
      const products = [];
      
      // 预定义的产品列表（实际使用时可以从 CMS 生成）
      const productFiles = [
        '_data/products/electric-fan.json',
        '_data/products/fan-motor.json'
      ];
      
      for (const file of productFiles) {
        try {
          const response = await fetch(file);
          if (response.ok) {
            const product = await response.json();
            if (product.published !== false) {
              products.push(product);
            }
          }
        } catch (e) {
          console.log('Failed to load:', file);
        }
      }
      
      // 按权重排序
      products.sort((a, b) => (a.weight || 0) - (b.weight || 0));
      
      return products;
    } catch (error) {
      console.error('Error loading products:', error);
      return [];
    }
  },
  
  // 按分类分组产品
  groupByCategory(products) {
    const groups = {};
    products.forEach(product => {
      const cat = product.category || '其他';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(product);
    });
    return groups;
  },
  
  // 渲染产品卡片
  renderProductCard(product) {
    const imageHtml = product.image 
      ? `<img src="${product.image}" alt="${product.title}" loading="lazy">`
      : `<div class="product-placeholder"><i class="fas fa-fan"></i></div>`;
    
    const featuresHtml = product.features 
      ? product.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')
      : '';
    
    const specsHtml = product.specs ? `
      <div class="product-specs-mini">
        ${product.specs.voltage ? `<span><i class="fas fa-bolt"></i> ${product.specs.voltage}</span>` : ''}
        ${product.specs.power ? `<span><i class="fas fa-plug"></i> ${product.specs.power}</span>` : ''}
      </div>
    ` : '';
    
    return `
      <div class="product-card" data-category="${product.category}" data-model="${product.model || ''}">
        <div class="product-image">
          ${imageHtml}
          <div class="product-overlay">
            <span class="product-category">${product.tag || product.category}</span>
            ${product.model ? `<span class="product-model">${product.model}</span>` : ''}
          </div>
        </div>
        <div class="product-content">
          <h3>${product.title}</h3>
          <p class="product-desc">${product.description || ''}</p>
          ${specsHtml}
          <ul class="product-features">${featuresHtml}</ul>
          <button class="product-link" onclick="ProductManager.showDetail('${product.title}')">
            查看详情 <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;
  },
  
  // 显示产品详情（弹窗）
  showDetail(title) {
    alert('产品详情功能开发中：' + title + '\n\n完整功能将在 CMS 配置完成后启用');
  },
  
  // 初始化产品展示
  async init() {
    const products = await this.loadProducts();
    const container = document.getElementById('products-grid-dynamic');
    
    if (container && products.length > 0) {
      container.innerHTML = products.map(p => this.renderProductCard(p)).join('');
    }
  }
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  ProductManager.init();
});
