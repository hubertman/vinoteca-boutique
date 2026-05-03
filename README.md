# Vinoteca Boutique

Una web completa para una vinoteca de vinos boutique con experiencias premium alrededor del vino.

## 🍷 Características

### Catálogo de Vinos
- **Vinos boutique de España, Argentina e Italia**
- Filtrado por país y tipo
- Sistema de calificación con estrellas
- Descripciones detalladas y precios

### Experiencias de Vino
- **Catas guiadas** con sommeliers expertos
- **Catas a ciegas** competitivas
- **Cursos intensivos** de 4 semanas
- Sistema de reservas online

### Eventos Especiales
- **Noches de Jazz & Vino** con saxofonista en vivo
- **Stand Up & Vino** con comediantes
- **Fiestas temáticas** mensuales
- Cuenta regresiva para próximos eventos

### Maridajes Gastronómicos
- **Cocina peruana** maridada con vinos
- Menú degustación con chef
- Platos clásicos: Lomo Saltado, Ceviche, Ají de Gallina
- Experiencias exclusivas

### Club de Fidelidad
- **3 niveles de membresía**: Vino, Sommelier, Connoisseur
- Descuentos progresivos (10%, 15%, 20%)
- Beneficios exclusivos por nivel
- Sistema de recompensas automático

### E-commerce
- Carrito de compras funcional
- Gestión de inventario
- Proceso de checkout
- Aplicación automática de descuentos

## 🚀 Tecnologías Utilizadas

- **HTML5** semántico y accesible
- **Tailwind CSS** para diseño moderno
- **JavaScript vanilla** para funcionalidad
- **Font Awesome** para iconos
- **Responsive Design** para todos los dispositivos

## 📁 Estructura del Proyecto

```
vinoteca-boutique/
├── index.html          # Página principal
├── styles.css          # Estilos personalizados
├── script.js           # Lógica JavaScript
├── package.json        # Dependencias del proyecto
└── README.md           # Documentación
```

## 🛠️ Instalación y Ejecución

1. **Clonar o descargar el proyecto**
2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   O alternativamente:
   ```bash
   npm start
   ```

4. **Abrir en el navegador**:
   La aplicación se abrirá automáticamente en `http://localhost:3000`

## 🎯 Funcionalidades Principales

### Navegación
- Menú principal con enlaces a todas las secciones
- Menú móvil responsivo
- Scroll suave entre secciones

### Catálogo Interactivo
- Filtrado dinámico por país
- Tarjetas de vino con información completa
- Sistema de calificación visual
- Agregado al carrito con notificaciones

### Sistema de Reservas
- Botones de reserva para experiencias
- Confirmación automática
- Notificaciones toast de feedback

### Carrito de Compras
- Modal flotante con productos
- Control de cantidades
- Eliminación de productos
- Cálculo automático de totales

### Programa de Lealtad
- Niveles basados en número de compras
- Descuentos automáticos
- Almacenamiento local persistente

## 🎨 Diseño y UX

- **Diseño elegante y sofisticado** con colores vino
- **Animaciones suaves** y micro-interacciones
- **Imágenes de alta calidad** de Unsplash
- **Tipografía legible** y jerarquía visual clara
- **Diseño responsivo** para móviles, tablets y desktop

## 📱 Optimización Móvil

- Menú hamburguesa para navegación móvil
- Grid adaptativo para diferentes tamaños
- Touch-friendly buttons y controles
- Optimización de imágenes para carga rápida

## 🔧 Personalización

### Agregar Nuevos Vinos
Edita el array `wines` en `script.js`:

```javascript
{
    id: 10,
    name: "Nombre del Vino",
    country: "espana|argentina|italia",
    region: "Región",
    type: "Tinto|Blanco|Rosado",
    price: 25.00,
    rating: 4.5,
    image: "URL de imagen",
    description: "Descripción del vino"
}
```

### Modificar Precios
Actualiza los valores `price` en el array de vinos.

### Cambiar Eventos
Modifica las fechas y descripciones en la sección de eventos del HTML.

## 🌐 SEO y Accesibilidad

- Meta tags optimizados
- Estructura semántica HTML5
- Textos alternativos para imágenes
- Navegación por teclado
- Contraste de colores WCAG compliant

## 📈 Futuras Mejoras

- Sistema de pago integrado
- Base de datos backend
- Sistema de usuarios y perfiles
- Reviews y calificaciones de usuarios
- Newsletter y marketing
- Sistema de inventario en tiempo real

## 🤝 Contribuciones

Siéntete libre de sugerir mejoras o reportar issues.

## 📄 Licencia

MIT License - Libre para uso comercial y personal.

---

**Vinoteca Boutique** - Donde cada botella cuenta una historia y cada experiencia crea un recuerdo.
