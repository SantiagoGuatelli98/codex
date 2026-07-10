# Generador de landings por JSON

Sistema simple para crear landings nuevas cambiando un solo archivo de datos: `client.config.json`.

La idea es vender y entregar páginas comerciales rápido para clientes chicos o medianos: aberturas, arquitectura, clínicas, negocios locales, profesionales y servicios.

## Qué incluye

- Next.js, React, TypeScript y TailwindCSS.
- Configuración activa en `client.config.json`.
- Componentes reutilizables que consumen datos por props.
- Contenido comercial, CTAs, colores, tipografía y SEO fuera de los componentes.
- Tres ejemplos listos en `examples/`.
- Guía de duplicación en `docs/duplicar-landing.md`.

## Configuración principal

`client.config.json` define:

- Nombre del negocio.
- Rubro.
- Slogan.
- Descripción corta.
- Beneficios.
- Servicios.
- Testimonios.
- Galería.
- Preguntas frecuentes.
- Datos de contacto.
- WhatsApp.
- Instagram.
- Colores.
- Tipografía.
- SEO title.
- SEO description.

También incluye textos de interfaz en `ui`, como llamadas a la acción, títulos de secciones, navegación y etiquetas de contacto. Esto evita hardcodear textos comerciales dentro de los componentes.

## Ejemplos incluidos

- `examples/client.config.aberturas.json`
- `examples/client.config.arquitectura.json`
- `examples/client.config.clinica-estetica.json`

Para activar un ejemplo, copiá su contenido sobre `client.config.json`.

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Flujo para crear una landing nueva

1. Copiar uno de los archivos de `examples/`.
2. Pegar su contenido en `client.config.json`.
3. Reemplazar datos del negocio, textos, servicios, imágenes y contacto.
4. Ajustar colores y tipografías.
5. Revisar `seo.title` y `seo.description`.
6. Ejecutar `npm run dev` y revisar responsive.
7. Ejecutar `npm run build` antes de publicar.

## Publicación

El proyecto está preparado para Vercel. Para cada cliente, se puede duplicar el repositorio, cambiar `client.config.json`, probar la landing y desplegar.

Si más adelante necesitás manejar muchas landings en un mismo proyecto, el siguiente paso simple sería mover las configuraciones a una carpeta `clients/` y generar rutas por cliente.

