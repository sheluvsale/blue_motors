# BlueMotors — Sitio web oficial

Sitio web profesional y moderno para **BlueMotors**, agencia de motores y pasolas con financiamientos en La Vega, República Dominicana.

Construido con **Astro**, **Tailwind CSS v4** y **React islands** para componentes interactivos.

## 🚀 Características

- Landing page con diseño responsivo y profesional.
- Secciones: Hero, Servicios, Inventario, Calculadora de cuotas, Testimonios y Contacto.
- Astro Islands: `VehicleFilter` y `LoanCalculator` son componentes React hidratados en el cliente.
- Botón flotante de WhatsApp con mensaje predefinido.
- Integración de mapa y enlaces a redes sociales.

## 📁 Project Structure

```text
/
├── public/
│   └── logo/
├── src/
│   ├── components/      # Astro + React components
│   ├── data/            # Datos de inventario
│   ├── layouts/         # Layout principal
│   ├── pages/           # Rutas
│   └── styles/          # Tailwind CSS
├── astro.config.mjs
└── package.json
```

## 🧞 Commands

| Command        | Action                                    |
| :------------- | :---------------------------------------- |
| `pnpm install` | Instala dependencias                      |
| `pnpm dev`     | Inicia servidor local en `localhost:4321` |
| `pnpm build`   | Compila el sitio en `./dist/`             |
| `pnpm preview` | Previsualiza el build localmente          |

## 👀 Próximos pasos sugeridos

- Reemplazar imágenes de placeholder en `public/images/` y vincular modelos reales.
- Conectar el formulario/contacto con un servicio como Formspree, Resend o un backend.
- Agregar un blog de noticias usando colecciones de contenido de Astro.
- Implementar SEO avanzado con sitemap, robots.txt y metadatos Open Graph.
