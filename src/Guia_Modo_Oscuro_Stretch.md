# Guía de Implementación del Modo Oscuro - Stretch

## Sistema Implementado

Se ha creado un sistema completo de modo oscuro para el sitio web de Stretch que mantiene los colores corporativos (azul y naranja) como elementos destacados mientras adapta fondos y textos según el tema seleccionado.

## Componentes del Sistema

### 1. Hook Personalizado: `useTheme`
- **Ubicación:** `/hooks/use-theme.tsx`
- **Funcionalidad:** Maneja el estado global del tema, persistencia en localStorage y detección automática de preferencias del sistema
- **Uso:** `const { theme, toggleTheme, setTheme } = useTheme();`

### 2. ThemeProvider
- **Integrado en:** `App.tsx`
- **Funcionalidad:** Provee el contexto del tema a toda la aplicación

### 3. Componente ThemeToggle
- **Ubicación:** `/components/ThemeToggle.tsx`
- **Funcionalidad:** Botón animado con tooltip para alternar entre modos claro y oscuro

## Clases CSS Disponibles

### Variables de Tema Automático (se adaptan según el modo)
```css
/* Fondos */
--stretch-bg: #ffffff (claro) / #0a0a0a (oscuro)
--stretch-card-bg: #ffffff (claro) / #1a1a1a (oscuro)
--stretch-muted-bg: #f8f9fa (claro) / #2a2a2a (oscuro)

/* Textos */
--stretch-text: #1a1a1a (claro) / #f5f5f5 (oscuro)
--stretch-card-text: #1a1a1a (claro) / #f5f5f5 (oscuro)
--stretch-muted-text: #6c757d (claro) / #a0a0a0 (oscuro)

/* Bordes */
--stretch-border: rgba(0,0,0,0.1) (claro) / rgba(255,255,255,0.1) (oscuro)
```

### Variables de Colores Corporativos (fijas, no cambian con el tema)
```css
/* Azul Stretch */
--stretch-blue: #004AAD
--stretch-blue-light: #1E6FBA
--stretch-blue-lighter: #3D8FE0
--stretch-blue-lightest: #5BAAFF
--stretch-blue-dark: #002A6B
--stretch-blue-darker: #001A4A

/* Amarillo Stretch */
--stretch-yellow: #FFC72C
--stretch-yellow-light: #FFD65A
--stretch-yellow-lighter: #FFE087
--stretch-yellow-dark: #E6B400
--stretch-yellow-darker: #CC9F00

/* Naranja Stretch */
--stretch-orange: #FF6F20
--stretch-orange-light: #FF8A47
--stretch-orange-lighter: #FFA36E
--stretch-orange-dark: #E55A0A
--stretch-orange-darker: #CC4F00
```

## Clases de Tailwind Disponibles

### Fondos Adaptativos
- `bg-stretch-bg` - Fondo principal
- `bg-stretch-card-bg` - Fondo de tarjetas
- `bg-stretch-muted-bg` - Fondo silenciado

### Textos Adaptativos
- `text-stretch-text` - Texto principal
- `text-stretch-card-text` - Texto en tarjetas
- `text-stretch-muted-text` - Texto silenciado

### Bordes Adaptativos
- `border-stretch-border` - Bordes que se adaptan al tema

### Colores Corporativos (siempre visibles)
- `bg-stretch-blue`, `text-stretch-blue`
- `bg-stretch-yellow`, `text-stretch-yellow`
- `bg-stretch-orange`, `text-stretch-orange`
- Variaciones: `-light`, `-lighter`, `-lightest`, `-dark`, `-darker`

## Cómo Actualizar Componentes Existentes

### 1. Reemplazar Fondos Estáticos
```jsx
// Antes
className="bg-white"

// Después
className="bg-stretch-bg"
```

### 2. Reemplazar Textos Estáticos
```jsx
// Antes
className="text-gray-900"

// Después
className="text-stretch-text"

// Para texto silenciado
className="text-stretch-muted-text"
```

### 3. Reemplazar Bordes
```jsx
// Antes
className="border-gray-200"

// Después
className="border-stretch-border"
```

### 4. Mantener Colores Corporativos
```jsx
// Para elementos destacados (botones principales, logos, etc.)
className="bg-stretch-blue text-white"
className="bg-stretch-orange text-white"

// Para hover states
className="hover:bg-stretch-blue-dark"
className="hover:text-stretch-orange"
```

### 5. Agregar Transiciones Suaves
```jsx
// Agregar transiciones para cambios suaves
className="transition-colors duration-300"
```

## Ejemplos de Patrones Comunes

### Tarjeta Adaptativa
```jsx
<div className="bg-stretch-card-bg text-stretch-card-text border border-stretch-border rounded-lg p-6 transition-colors duration-300">
  <h3 className="text-stretch-text mb-2">Título</h3>
  <p className="text-stretch-muted-text">Descripción</p>
  <button className="bg-stretch-blue hover:bg-stretch-blue-dark text-white px-4 py-2 rounded transition-colors">
    Acción
  </button>
</div>
```

### Botón Secundario con Hover Corporativo
```jsx
<button className="bg-transparent border border-stretch-border text-stretch-text hover:bg-stretch-orange hover:text-white hover:border-stretch-orange transition-colors duration-300">
  Botón Secundario
</button>
```

### Formulario Adaptativo
```jsx
<input className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text focus:border-stretch-blue transition-colors" />
```

## Componentes Ya Actualizados

✅ **App.tsx** - ThemeProvider integrado
✅ **Header.tsx** - Completamente adaptado con ThemeToggle
✅ **Footer.tsx** - Completamente adaptado
✅ **ThemeToggle.tsx** - Componente nuevo

## Componentes Pendientes de Actualización

- [ ] Home.tsx
- [ ] Products.tsx
- [ ] ProductDetail.tsx
- [ ] About.tsx
- [ ] Sustainability.tsx
- [ ] Careers.tsx
- [ ] Contact.tsx

## Notas Importantes

1. **Colores Corporativos:** Los colores azul (#004AAD) y naranja (#FF6F20) siempre deben mantenerse visibles y destacados en ambos modos
2. **Transiciones:** Agregar `transition-colors duration-300` para cambios suaves
3. **Contraste:** Verificar que los textos mantengan buen contraste en ambos modos
4. **Imágenes:** Las imágenes podrían necesitar filtros o versiones alternativas para el modo oscuro
5. **Persistencia:** El tema seleccionado se guarda automáticamente en localStorage

## Testing

Para probar el modo oscuro:
1. Hacer clic en el botón de luna/sol en el header
2. Verificar que todos los elementos cambien suavemente
3. Recargar la página para verificar persistencia
4. Probar en diferentes dispositivos y tamaños de pantalla