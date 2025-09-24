// Datos de ejemplo con imágenes locales
let products = [
    {
        id: 1,
        code: "GOR-001",
        name: "Gorra Baseball Clásica",
        description: "Gorra de baseball ajustable, color negro con logo frontal.",
        category: "gorras",
        image: "../Img/Imagen de WhatsApp 2025-09-24 a las 14.08.34_bc54f26a.jpg",
        inStock: true
    },
    {
        id: 2,
        code: "GOR-002",
        name: "Gorra Trucker",
        description: "Gorra trucker con malla trasera, diseño vintage.",
        category: "gorras",
        image: "../Img/Imagen de WhatsApp 2025-09-24 a las 14.08.54_6f08971a.jpg",
        inStock: false
    },
    {
        id: 4,
        code: "ACC-001",
        name: "Display para Gorras",
        description: "Soporte para exhibición de gorras.",
        category: "accesorios",
        image: "../Img/Imagen de WhatsApp 2025-09-24 a las 14.09.42_ac8461cb.jpg",
        inStock: true
    }
];

// Elementos del DOM
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const productsContainer = document.getElementById('products-container');
const adminProductsList = document.getElementById('admin-products-list');
const productForm = document.getElementById('product-form');
const categoryButtons = document.querySelectorAll('.category-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const imageInput = document.getElementById('product-image');
const imagePreview = document.getElementById('image-preview');

// Variables de estado
let currentCategory = 'all';
let currentSearch = '';
let selectedImageFile = null;

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    loadProductsFromStorage();
    renderProducts();
    renderAdminProducts();
    setupEventListeners();
});

// Configurar event listeners
function setupEventListeners() {
    // Navegación por pestañas
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(tc => tc.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Filtros por categoría
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            renderProducts();
        });
    });

    // Búsqueda
    searchBtn.addEventListener('click', function() {
        currentSearch = searchInput.value.toLowerCase();
        renderProducts();
    });

    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            currentSearch = searchInput.value.toLowerCase();
            renderProducts();
        }
    });

    // Preview de imagen seleccionada
    imageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Validar tipo de archivo
            if (!file.type.match('image.*')) {
                alert('Por favor, selecciona un archivo de imagen válido.');
                this.value = '';
                return;
            }
            
            // Validar tamaño (2MB máximo)
            if (file.size > 2 * 1024 * 1024) {
                alert('La imagen es demasiado grande. El tamaño máximo permitido es 2MB.');
                this.value = '';
                return;
            }
            
            selectedImageFile = file;
            showImagePreview(file);
        }
    });

    // Formulario de producto
    productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveProduct();
    });
}

// Mostrar preview de la imagen seleccionada
function showImagePreview(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Vista previa">`;
        imagePreview.classList.add('active');
    };
    
    reader.readAsDataURL(file);
}

// Guardar imagen en la carpeta fotos (simulado)
function saveImageToFolder(file, productCode) {
    // En un entorno real, aquí subirías el archivo al servidor
    // Por ahora, simulamos guardando la información del archivo
    
    const extension = file.name.split('.').pop();
    const fileName = `${productCode}.${extension}`;
    
    // En un entorno real, usarías FormData para subir el archivo
    // Por ahora, retornamos el nombre del archivo que se guardaría
    return fileName;
}

// Renderizar productos en el catálogo
function renderProducts() {
    productsContainer.innerHTML = '';
    
    let filteredProducts = products;
    
    // Filtrar por categoría
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === currentCategory);
    }
    
    // Filtrar por búsqueda
    if (currentSearch) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(currentSearch) || 
            product.description.toLowerCase().includes(currentSearch) ||
            product.code.toLowerCase().includes(currentSearch)
        );
    }
    
    // Mostrar productos
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<p>No se encontraron productos.</p>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIGhheSBpbWFnZW48L3RleHQ+PC9zdmc+'">
            <div class="product-info">
                <span class="product-code">${product.code}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                ${!product.inStock ? '<span class="out-of-stock">Agotado</span>' : ''}
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
}

// Renderizar productos en el panel administrativo
function renderAdminProducts() {
    adminProductsList.innerHTML = '';
    
    if (products.length === 0) {
        adminProductsList.innerHTML = '<p>No hay productos registrados.</p>';
        return;
    }
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        
        productItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIGltZzwvdGV4dD48L3N2Zz4='">
                <div>
                    <strong>${product.name}</strong> (${product.code})
                    <span class="stock-status ${product.inStock ? 'in-stock' : 'out-of-stock-status'}"></span>
                    ${product.inStock ? 'En stock' : 'Agotado'}
                </div>
            </div>
            <div class="admin-controls">
                <button class="toggle-stock" data-id="${product.id}">
                    ${product.inStock ? 'Marcar como agotado' : 'Marcar en stock'}
                </button>
                <button class="btn-danger delete-product" data-id="${product.id}">Eliminar</button>
            </div>
        `;
        
        adminProductsList.appendChild(productItem);
    });
    
    // Agregar event listeners a los botones
    document.querySelectorAll('.toggle-stock').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            toggleProductStock(productId);
        });
    });
    
    document.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            deleteProduct(productId);
        });
    });
}

// Guardar nuevo producto
function saveProduct() {
     const code = document.getElementById('product-code').value;
    const category = document.getElementById('product-category').value;
    const inStock = document.getElementById('product-stock').checked;
    
    // Validaciones básicas
    if ( !code || !category) {
        alert('Por favor, completa todos los campos obligatorios.');
        return;
    }
    
    // Verificar si el código ya existe
    if (products.some(product => product.code === code)) {
        alert('El código ya existe. Por favor, usa un código único.');
        return;
    }
    
    // Procesar la imagen
    let imagePath = '../Img';
    
    if (selectedImageFile) {
        // En un entorno real, aquí subirías la imagen al servidor
        // Por ahora, simulamos guardando el nombre del archivo
        const extension = selectedImageFile.name.split('.').pop();
        imagePath = `../Img${code}.${extension}`;
        
        // En un entorno real, usarías esto para subir la imagen:
        // uploadImage(selectedImageFile, code);
    }
    
    // Crear nuevo producto
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        code,
        category,
        image: imagePath,
        inStock
    };
    
    products.push(newProduct);
    
    // Limpiar formulario
    productForm.reset();
    imagePreview.classList.remove('active');
    imagePreview.innerHTML = '';
    selectedImageFile = null;
    
    // Actualizar vistas
    renderProducts();
    renderAdminProducts();
    
    // Guardar en localStorage
    saveProductsToStorage();
    
    alert('Producto guardado correctamente.');
}

// Función para subir imagen (para cuando tengas backend)
function uploadImage(file, productCode) {
    // Esta función sería implementada cuando tengas un servidor
    const formData = new FormData();
    formData.append('image', file);
    formData.append('productCode', productCode);
    
    // Ejemplo de cómo sería con fetch:
    /*
    fetch('/upload-image', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        console.log('Imagen subida:', data);
    })
    .catch(error => {
        console.error('Error al subir imagen:', error);
    });
    */
}

// Cambiar estado de stock
function toggleProductStock(productId) {
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex !== -1) {
        products[productIndex].inStock = !products[productIndex].inStock;
        renderProducts();
        renderAdminProducts();
        saveProductsToStorage();
    }
}

// Eliminar producto
function deleteProduct(productId) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        products = products.filter(p => p.id !== productId);
        renderProducts();
        renderAdminProducts();
        saveProductsToStorage();
    }
}

// Función para guardar productos en localStorage
function saveProductsToStorage() {
    localStorage.setItem('catalogProducts', JSON.stringify(products));
}

// Función para cargar productos desde localStorage
function loadProductsFromStorage() {
    const savedProducts = localStorage.getItem('catalogProducts');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    }
}