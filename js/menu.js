// Datos completos de los platos
const platosData = {
	aperitivos: [
		{
			nombre: "Ceviche Costeño",
			precio: "$16.000",
			imagen: "images/home/ceviche.jpeg",
			descripcion: "Pescado fresco marinado en limón con cebolla, cilantro y ají dulce",
			descripcionLarga: "Delicioso ceviche preparado con pescado del día, marinado en jugo de limón fresco durante el tiempo perfecto para lograr la textura ideal. Acompañado de cebolla morada, cilantro fresco, ají dulce y un toque de sal marina.",
			ingredientes: ["Pescado fresco del día", "Jugo de limón", "Cebolla morada", "Cilantro fresco", "Ají dulce", "Sal marina"],
			tags: ["Fresco", "Tradicional"],
			tiempo: "15 min",
			calorias: "180 kcal",
			picante: "Medio"
		},
		{
			nombre: "Langostinos al Ajillo",
			precio: "$26.000",
			imagen: "images/home/Receta de Langostinos al Ajillo Tradicional - Paulina Cocina.jpeg",
			descripcion: "Langostinos frescos salteados en aceite de oliva, ajo y perejil",
			descripcionLarga: "Langostinos jumbo frescos, salteados a la perfección en aceite de oliva extra virgen con abundante ajo picado y perejil fresco. Un toque de vino blanco y mantequilla le dan ese sabor irresistible.",
			ingredientes: ["Langostinos frescos", "Aceite de oliva", "Ajo fresco", "Perejil", "Vino blanco", "Mantequilla", "Limón"],
			tags: ["Premium", "Mariscos"],
			tiempo: "12 min",
			calorias: "220 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Empanadas Costeñas",
			precio: "$12.000",
			imagen: "images/home/empanadas.jpeg",
			descripcion: "Tradicionales empanadas rellenas de pollo, carne o queso",
			descripcionLarga: "Nuestras empanadas son preparadas con masa de maíz tradicional, fritas hasta lograr un dorado perfecto. Rellenas generosamente con tu elección de pollo desmechado, carne molida o queso costeño. Servidas con ají casero.",
			ingredientes: ["Masa de maíz", "Relleno (pollo/carne/queso)", "Aceite", "Ají casero", "Limón"],
			tags: ["Clásico", "Casero"],
			tiempo: "10 min",
			calorias: "280 kcal",
			picante: "Medio"
		},
		{
			nombre: "Bolitas de Queso",
			precio: "$14.000",
			imagen: "images/home/bolitas de queso.jpeg",
			descripcion: "Deliciosas bolitas de queso costeño doradas y crujientes",
			descripcionLarga: "Estas bolitas están hechas con auténtico queso costeño, mezclado con una masa especial y fritas hasta lograr una textura crujiente por fuera y cremosa por dentro. Un clásico irresistible de la costa.",
			ingredientes: ["Queso costeño", "Harina de trigo", "Huevo", "Sal", "Aceite para freír"],
			tags: ["Popular", "Vegetariano"],
			tiempo: "15 min",
			calorias: "310 kcal",
			picante: "No"
		},
		{
			nombre: "Salpicón de Mariscos",
			precio: "$18.000",
			imagen: "images/home/salpicon de mariscos.jpeg",
			descripcion: "Mezcla fresca de mariscos con vegetales y salsa rosada",
			descripcionLarga: "Combinación refrescante de camarones, langostinos y pulpo cocidos al punto perfecto, mezclados con pimientos, cebolla y apio. Todo bañado en nuestra salsa rosada casera con un toque de limón.",
			ingredientes: ["Camarones", "Langostinos", "Pulpo", "Pimientos", "Cebolla", "Apio", "Salsa rosada", "Limón"],
			tags: ["Ligero", "Saludable"],
			tiempo: "18 min",
			calorias: "195 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Suero Costeño con Arepa",
			precio: "$20.000",
			imagen: "images/home/deliciosa arepa rellena de chorizos y algo más ❤️.jpeg",
			descripcion: "Auténtico suero costeño acompañado de arepa de huevo",
			descripcionLarga: "El verdadero sabor de la costa colombiana. Suero costeño artesanal acompañado de arepa de huevo dorada y crujiente. Un desayuno o snack tradicional que te transportará directamente a las playas del Caribe.",
			ingredientes: ["Suero costeño artesanal", "Arepa de maíz", "Huevo", "Aceite", "Sal"],
			tags: ["Auténtico", "Regional"],
			tiempo: "12 min",
			calorias: "350 kcal",
			picante: "No"
		}
	],
	principales: [
		{
			nombre: "Tilapia a la Plancha",
			precio: "$22.000",
			imagen: "images/home/Tilapia Sellada a la Perfección_ Suave, Jugosa y….jpeg",
			descripcion: "Tilapia fresca a la plancha con vegetales salteados y arroz con coco",
			descripcionLarga: "Filete de tilapia fresca sazonado con especias costeñas y cocinado a la plancha para mantener su jugosidad. Acompañado de vegetales salteados al wok y nuestro cremoso arroz de coco. Una opción saludable y deliciosa.",
			ingredientes: ["Tilapia fresca", "Especias costeñas", "Vegetales mixtos", "Arroz de coco", "Limón", "Aceite de oliva"],
			tags: ["Saludable", "Bajo en grasa"],
			tiempo: "20 min",
			calorias: "380 kcal",
			picante: "Bajo",
			destacado: true
		},
		{
			nombre: "Guiso de Cola",
			precio: "$30.000",
			imagen: "images/home/Descubra os Ingredientes Chave Para Rabo De Toro.jpeg",
			descripcion: "Tradicional guiso de cola de res con yuca y plátano verde",
			descripcionLarga: "Cola de res cocinada lentamente durante horas hasta lograr una carne tierna que se deshace. El guiso es preparado con yuca, plátano verde, mazorca y verduras en un caldo rico y sabroso. Servido con arroz blanco.",
			ingredientes: ["Cola de res", "Yuca", "Plátano verde", "Mazorca", "Papa", "Zanahoria", "Caldo de res", "Especias"],
			tags: ["Tradicional", "Abundante"],
			tiempo: "180 min",
			calorias: "650 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Bagre Frito",
			precio: "$28.000",
			imagen: "images/home/Pescado Frito En Freidora De Aire_ ¡5 Pasos Irresistibles!.jpeg",
			descripcion: "Bagre del río frito con patacón, yuca y ensalada fresca",
			descripcionLarga: "Bagre fresco del río, marinado en limón y especias, luego frito hasta lograr una piel crujiente mientras mantiene su carne jugosa. Acompañado de patacón crujiente, yuca frita y ensalada fresca con vinagreta de la casa.",
			ingredientes: ["Bagre fresco", "Limón", "Especias costeñas", "Patacón", "Yuca", "Ensalada mixta", "Vinagreta"],
			tags: ["Crujiente", "Del río"],
			tiempo: "25 min",
			calorias: "580 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Cazuela de Mariscos",
			precio: "$24.000",
			imagen: "images/home/_¡Esta cazuela de mariscos es una delicia que….jpeg",
			descripcion: "Exquisita cazuela con camarones, langostinos y pulpo en salsa criolla",
			descripcionLarga: "Una explosión de sabores del mar. Camarones frescos, langostinos y pulpo tierno cocinados en una salsa criolla cremosa con leche de coco, pimientos y especias. Servido en cazuela de barro caliente con arroz blanco.",
			ingredientes: ["Camarones", "Langostinos", "Pulpo", "Leche de coco", "Pimientos", "Cebolla", "Tomate", "Especias"],
			tags: ["Mariscos", "Cremosa"],
			tiempo: "30 min",
			calorias: "520 kcal",
			picante: "Medio"
		},
		{
			nombre: "Pargo Rojo al Horno",
			precio: "$32.000",
			imagen: "images/home/Pargo Rojo al Sartén.jpeg",
			descripcion: "Pargo rojo fresco al horno con arroz de coco y ensalada",
			descripcionLarga: "Pargo rojo entero, marinado con ajo, limón y hierbas frescas, horneado lentamente para preservar su jugosidad natural. Acompañado de arroz de coco con pasas y ensalada fresca. Nuestro plato premium más solicitado.",
			ingredientes: ["Pargo rojo entero", "Ajo", "Limón", "Hierbas frescas", "Arroz de coco", "Ensalada", "Aceite de oliva"],
			tags: ["Premium", "Al horno"],
			tiempo: "35 min",
			calorias: "480 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Churrasco Costeño",
			precio: "$35.000",
			imagen: "images/home/Segredos para um Churrasco  Perfeito.jpeg",
			descripcion: "Jugoso churrasco a la parrilla con chimichurri y papas criollas",
			descripcionLarga: "Corte premium de carne de res, sazonado con sal marina y pimienta, sellado a la parrilla al punto de tu preferencia. Servido con chimichurri casero, papas criollas fritas y ensalada. Para los amantes de la carne.",
			ingredientes: ["Carne de res premium", "Sal marina", "Pimienta", "Chimichurri", "Papas criollas", "Ensalada", "Mantequilla de ajo"],
			tags: ["A la parrilla", "Jugoso"],
			tiempo: "25 min",
			calorias: "720 kcal",
			picante: "Bajo"
		}
	],
	acompañamientos: [
		{
			nombre: "Kibbeh Costeño",
			precio: "$10.000",
			imagen: "images/home/Kebbeh b Joz.jpeg",
			descripcion: "Tradicional kibbeh con influencia árabe adaptado al paladar costeño",
			descripcionLarga: "Nuestra versión costeña del kibbeh árabe. Carne molida mezclada con trigo bulgur y especias, relleno de carne sazonada con cebolla y piñones. Frito hasta dorarse perfectamente. Una deliciosa fusión cultural.",
			ingredientes: ["Carne molida", "Trigo bulgur", "Cebolla", "Piñones", "Especias árabes", "Aceite"],
			tags: ["Árabe", "Fusión"],
			tiempo: "20 min",
			calorias: "290 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Tostones con Suero",
			precio: "$20.000",
			imagen: "images/home/Plantain Tostones – Crispy, Salty & Irresistible - Melissa Recipes.jpeg",
			descripcion: "Crujientes tostones acompañados de suero costeño y hogao",
			descripcionLarga: "Plátano verde cortado, aplastado y frito dos veces para lograr la textura crujiente perfecta. Acompañado de suero costeño artesanal y hogao casero. El aperitivo perfecto para compartir.",
			ingredientes: ["Plátano verde", "Suero costeño", "Hogao", "Aceite", "Sal"],
			tags: ["Crujiente", "Tradicional"],
			tiempo: "15 min",
			calorias: "320 kcal",
			picante: "No"
		},
		{
			nombre: "Bollo de Yuca",
			precio: "$12.000",
			imagen: "images/home/bollo de yuca.jpeg",
			descripcion: "Auténtico bollo de yuca envuelto en hoja de bijao",
			descripcionLarga: "Preparado de forma tradicional con yuca rallada, queso costeño y mantequilla, envuelto en hoja de bijao y cocido al vapor. Un acompañamiento ancestral que conserva todo el sabor de la tradición.",
			ingredientes: ["Yuca", "Queso costeño", "Mantequilla", "Sal", "Hoja de bijao"],
			tags: ["Casero", "Ancestral"],
			tiempo: "45 min",
			calorias: "250 kcal",
			picante: "No"
		},
		{
			nombre: "Cayeye con Huevo",
			precio: "$8.000",
			imagen: "images/home/Cayeye.jpeg",
			descripcion: "Plátano verde majado con huevo frito y cebollitas encurtidas",
			descripcionLarga: "Desayuno típico costeño. Plátano verde cocido y majado con mantequilla hasta lograr una textura cremosa. Servido con huevo frito, cebollitas encurtidas y un toque de suero. Energía para todo el día.",
			ingredientes: ["Plátano verde", "Mantequilla", "Huevo", "Cebolla encurtida", "Suero costeño"],
			tags: ["Desayuno", "Energético"],
			tiempo: "18 min",
			calorias: "380 kcal",
			picante: "No"
		},
		{
			nombre: "Sancocho de Gallina",
			precio: "$9.000",
			imagen: "images/home/sancocho.jpeg",
			descripcion: "Caldo nutritivo con gallina criolla y verduras frescas",
			descripcionLarga: "El reconfortante sancocho de la abuela. Gallina criolla cocida lentamente con yuca, plátano, mazorca, papa y ñame. Un caldo rico y nutritivo perfecto para cualquier ocasión. Servido con arroz blanco y aguacate.",
			ingredientes: ["Gallina criolla", "Yuca", "Plátano", "Mazorca", "Papa", "Ñame", "Cilantro", "Cebolla"],
			tags: ["Nutritivo", "Casero"],
			tiempo: "120 min",
			calorias: "420 kcal",
			picante: "Bajo"
		},
		{
			nombre: "Arroz de Coco",
			precio: "$11.000",
			imagen: "images/home/Arroz con Coco or Colombian Rice with Coconut – Familia Kitchen.jpeg",
			descripcion: "Cremoso arroz cocinado en leche de coco con pasas",
			descripcionLarga: "Nuestro famoso arroz de coco, preparado con el método tradicional. El arroz se cocina en leche de coco hasta lograr un color dorado y una textura cremosa. Las pasas le dan un toque dulce irresistible.",
			ingredientes: ["Arroz", "Leche de coco", "Pasas", "Azúcar", "Sal", "Aceite"],
			tags: ["Dulce", "Cremoso"],
			tiempo: "40 min",
			calorias: "280 kcal",
			picante: "No"
		}
	],
	bebidas: [
		{
			nombre: "Tamarindo Fresco",
			precio: "$15.000",
			imagen: "images/home/Jugo de Tamarindo.jpeg",
			descripcion: "Refrescante bebida de tamarindo natural con hielo y azúcar",
			descripcionLarga: "Jugo natural de tamarindo, preparado con la pulpa fresca de la fruta, agua, azúcar y hielo. Una bebida refrescante con el balance perfecto entre dulce y ácido. Ideal para acompañar tus platos.",
			ingredientes: ["Pulpa de tamarindo", "Agua", "Azúcar", "Hielo"],
			tags: ["Natural", "Refrescante"],
			tiempo: "5 min",
			calorias: "120 kcal",
			picante: "No"
		},
		{
			nombre: "Corozo en Leche",
			precio: "$18.000",
			imagen: "images/home/Jugo de corozo.jpeg",
			descripcion: "Deliciosa bebida de corozo con leche condensada y canela",
			descripcionLarga: "Bebida típica de la costa atlántica. El corozo, una fruta silvestre de la región, se mezcla con leche, leche condensada y un toque de canela. Cremosa, dulce y con un sabor único que te sorprenderá.",
			ingredientes: ["Corozo", "Leche", "Leche condensada", "Canela", "Hielo"],
			tags: ["Cremosa", "Típica"],
			tiempo: "8 min",
			calorias: "280 kcal",
			picante: "No"
		},
		{
			nombre: "Chicha de Maíz",
			precio: "$14.000",
			imagen: "images/home/Las chichas de Fiorpan 😋.jpeg",
			descripcion: "Tradicional chicha de maíz con panela y especias",
			descripcionLarga: "Bebida ancestral preparada con maíz fermentado, panela y especias como canela y clavo. Una bebida dulce y espesa que forma parte de nuestra tradición culinaria. Servida bien fría.",
			ingredientes: ["Maíz", "Panela", "Canela", "Clavo", "Agua"],
			tags: ["Ancestral", "Dulce"],
			tiempo: "10 min",
			calorias: "220 kcal",
			picante: "No"
		},
		{
			nombre: "Agua de Panela con Limón",
			precio: "$16.000",
			imagen: "images/home/Aguapanela o agua de panela_ la bebida colombiana….jpeg",
			descripcion: "Energizante agua de panela con limón y hielo",
			descripcionLarga: "La bebida energizante por excelencia de Colombia. Panela disuelta en agua caliente, enfriada con hielo y servida con jugo de limón fresco. Natural, refrescante y llena de energía. También disponible caliente.",
			ingredientes: ["Panela", "Agua", "Limón", "Hielo"],
			tags: ["Energizante", "Saludable"],
			tiempo: "5 min",
			calorias: "150 kcal",
			picante: "No"
		},
		{
			nombre: "Café Colombiano",
			precio: "$17.000",
			imagen: "images/home/café solo.jpeg",
			descripcion: "Aromático café 100% colombiano de la región cafetera",
			descripcionLarga: "Café premium 100% colombiano de la zona cafetera. Granos seleccionados, tostados y molidos para resaltar sus notas frutales y achocolatadas. Preparado en cafetera tradicional. El mejor café para cerrar tu comida.",
			ingredientes: ["Café colombiano premium", "Agua", "Azúcar (opcional)"],
			tags: ["Premium", "100% Colombiano"],
			tiempo: "5 min",
			calorias: "5 kcal",
			picante: "No"
		},
		{
			nombre: "Mazamorra de Maíz",
			precio: "$12.000",
			imagen: "images/home/Mazamorra_ Traditional Paraguayan Recipe (Kaguyjy) - Camila Made.jpeg",
			descripcion: "Cremosa mazamorra de maíz con leche y canela en polvo",
			descripcionLarga: "Postre tradicional colombiano. Maíz molido cocido con leche hasta lograr una consistencia cremosa. Servido caliente con canela en polvo espolvoreada y panela rallada. Reconfortante y delicioso.",
			ingredientes: ["Maíz molido", "Leche", "Panela", "Canela", "Sal"],
			tags: ["Postre", "Caliente"],
			tiempo: "12 min",
			calorias: "240 kcal",
			picante: "No"
		}
	]
};

// Función para crear el modal de detalles
function crearModalDetalles() {
	const modal = document.createElement('div');
	modal.className = 'modal-detalles';
	modal.innerHTML = `
		<div class="modal-overlay"></div>
		<div class="modal-content">
			<button class="modal-close">
				<i class="fa-solid fa-xmark"></i>
			</button>
			<div class="modal-body">
				<div class="modal-image-container">
					<img src="" alt="" class="modal-image">
					<button class="btn-zoom">
						<i class="fa-solid fa-magnifying-glass-plus"></i>
						Ampliar Imagen
					</button>
				</div>
				<div class="modal-info">
					<div class="modal-header">
						<h2 class="modal-title"></h2>
						<span class="modal-price"></span>
					</div>
					<p class="modal-description"></p>
					<div class="modal-specs">
						<div class="spec-item">
							<i class="fa-solid fa-clock"></i>
							<span class="spec-label">Tiempo</span>
							<span class="spec-value time"></span>
						</div>
						<div class="spec-item">
							<i class="fa-solid fa-fire"></i>
							<span class="spec-label">Calorías</span>
							<span class="spec-value calories"></span>
						</div>
						<div class="spec-item">
							<i class="fa-solid fa-pepper-hot"></i>
							<span class="spec-label">Picante</span>
							<span class="spec-value spicy"></span>
						</div>
					</div>
					<div class="modal-ingredients">
						<h3>Ingredientes:</h3>
						<ul class="ingredients-list"></ul>
					</div>
					<div class="modal-tags"></div>
					<div class="modal-actions">
						<button class="btn btn-primary btn-order">
							<i class="fa-solid fa-shopping-cart"></i>
							Ordenar Ahora
						</button>
						<button class="btn btn-secondary btn-add-favorite">
							<i class="fa-regular fa-heart"></i>
							Agregar a Favoritos
						</button>
					</div>
				</div>
			</div>
		</div>
	`;
	document.body.appendChild(modal);
	return modal;
}

// Función para crear el modal de zoom
function crearModalZoom() {
	const zoomModal = document.createElement('div');
	zoomModal.className = 'modal-zoom';
	zoomModal.innerHTML = `
		<div class="zoom-overlay"></div>
		<div class="zoom-container">
			<button class="zoom-close">
				<i class="fa-solid fa-xmark"></i>
			</button>
			<img src="" alt="" class="zoom-image">
			<div class="zoom-controls">
				<button class="zoom-btn zoom-in">
					<i class="fa-solid fa-plus"></i>
				</button>
				<button class="zoom-btn zoom-out">
					<i class="fa-solid fa-minus"></i>
				</button>
				<button class="zoom-btn zoom-reset">
					<i class="fa-solid fa-arrows-rotate"></i>
				</button>
			</div>
		</div>
	`;
	document.body.appendChild(zoomModal);
	return zoomModal;
}

// Variables globales
let currentZoom = 1;
let isDragging = false;
let startX, startY, translateX = 0, translateY = 0;

// Función para abrir modal de detalles
function abrirModalDetalles(plato) {
	const modal = document.querySelector('.modal-detalles') || crearModalDetalles();
	
	// Llenar información del modal
	modal.querySelector('.modal-image').src = plato.imagen;
	modal.querySelector('.modal-image').alt = plato.nombre;
	modal.querySelector('.modal-title').textContent = plato.nombre;
	modal.querySelector('.modal-price').textContent = plato.precio;
	modal.querySelector('.modal-description').textContent = plato.descripcionLarga;
	
	// Especificaciones
	modal.querySelector('.spec-value.time').textContent = plato.tiempo;
	modal.querySelector('.spec-value.calories').textContent = plato.calorias;
	modal.querySelector('.spec-value.spicy').textContent = plato.picante;
	
	// Ingredientes
	const ingredientesList = modal.querySelector('.ingredients-list');
	ingredientesList.innerHTML = '';
	plato.ingredientes.forEach(ing => {
		const li = document.createElement('li');
		li.innerHTML = `<i class="fa-solid fa-check"></i> ${ing}`;
		ingredientesList.appendChild(li);
	});
	
	// Tags
	const tagsContainer = modal.querySelector('.modal-tags');
	tagsContainer.innerHTML = '';
	plato.tags.forEach(tag => {
		const span = document.createElement('span');
		span.className = 'tag';
		span.textContent = tag;
		tagsContainer.appendChild(span);
	});
	
	// Mostrar modal
	modal.classList.add('active');
	document.body.style.overflow = 'hidden';
	
	// Event listeners para cerrar
	modal.querySelector('.modal-close').onclick = cerrarModalDetalles;
	modal.querySelector('.modal-overlay').onclick = cerrarModalDetalles;
	
	// Event listener para zoom
	modal.querySelector('.btn-zoom').onclick = () => abrirModalZoom(plato.imagen, plato.nombre);
	
	// Event listeners para acciones
	modal.querySelector('.btn-order').onclick = () => {
		alert(`¡Excelente elección! ${plato.nombre} será agregado a tu orden.`);
	};
	
	modal.querySelector('.btn-add-favorite').onclick = function() {
		const icon = this.querySelector('i');
		if (icon.classList.contains('fa-regular')) {
			icon.classList.remove('fa-regular');
			icon.classList.add('fa-solid');
			this.innerHTML = '<i class="fa-solid fa-heart"></i> Agregado a Favoritos';
		} else {
			icon.classList.remove('fa-solid');
			icon.classList.add('fa-regular');
			this.innerHTML = '<i class="fa-regular fa-heart"></i> Agregar a Favoritos';
		}
	};
}

// Función para cerrar modal de detalles
function cerrarModalDetalles() {
	const modal = document.querySelector('.modal-detalles');
	modal.classList.remove('active');
	document.body.style.overflow = '';
}

// Función para abrir modal de zoom
function abrirModalZoom(imageSrc, imageAlt) {
	const zoomModal = document.querySelector('.modal-zoom') || crearModalZoom();
	const zoomImage = zoomModal.querySelector('.zoom-image');
	
	zoomImage.src = imageSrc;
	zoomImage.alt = imageAlt;
	currentZoom = 1;
	translateX = 0;
	translateY = 0;
	actualizarZoomTransform(zoomImage);
	
	zoomModal.classList.add('active');
	
	// Event listeners
	zoomModal.querySelector('.zoom-close').onclick = cerrarModalZoom;
	zoomModal.querySelector('.zoom-overlay').onclick = cerrarModalZoom;
	zoomModal.querySelector('.zoom-in').onclick = () => ajustarZoom(zoomImage, 0.2);
	zoomModal.querySelector('.zoom-out').onclick = () => ajustarZoom(zoomImage, -0.2);
	zoomModal.querySelector('.zoom-reset').onclick = () => resetearZoom(zoomImage);
	
	// Drag functionality
	zoomImage.onmousedown = (e) => iniciarDrag(e, zoomImage);
	zoomImage.ontouchstart = (e) => iniciarDrag(e.touches[0], zoomImage);
	
	// Mouse wheel zoom
	zoomModal.onwheel = (e) => {
		e.preventDefault();
		ajustarZoom(zoomImage, e.deltaY > 0 ? -0.1 : 0.1);
	};
}

// Función para cerrar modal de zoom
function cerrarModalZoom() {
	const zoomModal = document.querySelector('.modal-zoom');
	zoomModal.classList.remove('active');
}

// Funciones de zoom
function ajustarZoom(img, delta) {
	currentZoom = Math.max(1, Math.min(3, currentZoom + delta));
	actualizarZoomTransform(img);
}

function resetearZoom(img) {
	currentZoom = 1;
	translateX = 0;
	translateY = 0;
	actualizarZoomTransform(img);
}

function actualizarZoomTransform(img) {
	img.style.transform = `scale(${currentZoom}) translate(${translateX}px, ${translateY}px)`;
}

function iniciarDrag(e, img) {
	if (currentZoom <= 1) return;
	
	isDragging = true;
	startX = e.clientX - translateX;
	startY = e.clientY - translateY;
	img.style.cursor = 'grabbing';
	
	const onMove = (e) => {
		if (!isDragging) return;
		const clientX = e.clientX || e.touches[0].clientX;
		const clientY = e.clientY || e.touches[0].clientY;
		translateX = clientX - startX;
		translateY = clientY - startY;
		actualizarZoomTransform(img);
	};
	
	const onEnd = () => {
		isDragging = false;
		img.style.cursor = 'grab';
		document.removeEventListener('mousemove', onMove);
		document.removeEventListener('mouseup', onEnd);
		document.removeEventListener('touchmove', onMove);
		document.removeEventListener('touchend', onEnd);
	};
	
	document.addEventListener('mousemove', onMove);
	document.addEventListener('mouseup', onEnd);
	document.addEventListener('touchmove', onMove);
	document.addEventListener('touchend', onEnd);
}

// Función para inicializar todos los botones "Ver Detalles"
function inicializarBotonesDetalles() {
	const botonesVer = document.querySelectorAll('.btn-view');
	
	botonesVer.forEach(boton => {
		boton.addEventListener('click', function(e) {
			e.preventDefault();
			
			// Obtener información del plato
			const menuItem = this.closest('.menu-item');
			const nombre = menuItem.querySelector('.item-header h3').textContent;
			const categoria = menuItem.closest('.menu-category').dataset.category;
			
			// Buscar el plato en los datos
			const plato = platosData[categoria].find(p => p.nombre === nombre);
			
			if (plato) {
				abrirModalDetalles(plato);
			}
		});
	});
}

// Función para cambiar entre categorías del menú
function inicializarTabsMenu() {
	const tabs = document.querySelectorAll('.menu-tab');
	const categorias = document.querySelectorAll('.menu-category');
	
	tabs.forEach(tab => {
		tab.addEventListener('click', function() {
			const categoria = this.dataset.category;
			
			// Actualizar tabs activos
			tabs.forEach(t => t.classList.remove('active'));
			this.classList.add('active');
			
			// Mostrar categoría correspondiente
			categorias.forEach(cat => {
				if (cat.dataset.category === categoria) {
					cat.classList.add('active');
				} else {
					cat.classList.remove('active');
				}
			});
		});
	});
}

// Event listener para cerrar modales con ESC
document.addEventListener('keydown', function(e) {
	if (e.key === 'Escape') {
		const modalZoom = document.querySelector('.modal-zoom.active');
		const modalDetalles = document.querySelector('.modal-detalles.active');
		
		if (modalZoom) {
			cerrarModalZoom();
		} else if (modalDetalles) {
			cerrarModalDetalles();
		}
	}
});

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
	inicializarBotonesDetalles();
	inicializarTabsMenu();
	
	console.log('Sistema de detalles y zoom inicializado correctamente');
});