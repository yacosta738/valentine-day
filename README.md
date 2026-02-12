# Will You Be My Valentine? 💕

Una divertida app de San Valentín migrada de React a Astro.

## 🚀 Deploy en GitHub Pages

Para hacer deploy en GitHub Pages, necesitas configurar un par de cosas:

### 1. Actualizar la configuración de Astro

Edita `astro.config.mjs` y reemplaza `username` con tu nombre de usuario de GitHub:

```javascript
site: 'https://tuusername.github.io',
base: '/valentine-day',
```

### 2. Actualizar package.json

Edita `package.json` y reemplaza `username` con tu nombre de usuario:

```json
"homepage": "https://tuusername.github.io/valentine-day"
```

### 3. Configurar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Ve a **Settings** → **Pages**
3. En "Source", selecciona "GitHub Actions"

### 4. Hacer push

```bash
git add .
git commit -m "Prepare for GitHub Pages deploy"
git push origin main
```

El GitHub Action se ejecutará automáticamente y hará el deploy.

## 🛠️ Desarrollo local

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm run dev

# Build para producción
pnpm run build

# Previsualizar build
pnpm run preview
```

## ✨ Características

- 💚 Botón "Yes" que crece con cada clic en "No"
- 🏃 Botón "No" que huye del cursor después de 5 clics
- 🎭 16 frases diferentes para el botón "No"
- 🐻 GIFs adorables de ositos
- 💝 Mensaje de éxito cuando aceptan ser tu Valentine

## 📝 Tecnologías

- [Astro](https://astro.build/) - Framework web
- [Tailwind CSS](https://tailwindcss.com/) - Estilos
- Vanilla JavaScript - Interactividad

## 🎨 Original

App original en React por [saurabhnemade](https://github.com/saurabhnemade/will-you-be-my-valentine)
