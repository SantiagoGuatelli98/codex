# Cómo duplicar una landing

Este proyecto genera una landing completa desde `client.config.json`. Para crear una landing nueva, no hace falta tocar componentes si el diseño general sirve para el cliente.

## Flujo recomendado

1. Elegí una configuración base desde `examples/`.
2. Copiala como `client.config.json` en la raíz del proyecto.
3. Cambiá textos, beneficios, servicios, testimonios, galería, contacto, redes, colores, tipografías y SEO.
4. Ejecutá `npm run dev` para revisar la landing localmente.
5. Ajustá imágenes, jerarquía de servicios y llamado a la acción.
6. Ejecutá `npm run build` antes de publicar.

## Archivos importantes

- `client.config.json`: landing activa.
- `examples/client.config.aberturas.json`: ejemplo para aberturas y cerramientos.
- `examples/client.config.arquitectura.json`: ejemplo para arquitectura.
- `examples/client.config.clinica-estetica.json`: ejemplo para clínica estética.
- `src/lib/landing-config.ts`: tipos esperados por la configuración.
- `src/components/sections/`: secciones visuales que consumen la configuración.

## Reglas para nuevas landings

- No escribir textos comerciales dentro de componentes.
- Mantener los textos de venta, CTAs, preguntas frecuentes y datos del negocio dentro de `client.config.json`.
- Usar imágenes reales o referencias visuales de buena calidad.
- Revisar que el `seo.title` y `seo.description` sean específicos del negocio.
- Mantener el WhatsApp con formato internacional, sin `+`, espacios ni guiones.

## Checklist antes de entregar

- Nombre del negocio correcto.
- Rubro y slogan claros.
- Beneficios orientados al problema del cliente.
- Servicios concretos y fáciles de entender.
- Testimonios reales o reemplazados por contenido aprobado.
- Galería con imágenes de buena calidad y textos `alt`.
- Preguntas frecuentes útiles para reducir dudas.
- WhatsApp, Instagram, email, teléfono y zona revisados.
- Colores con buen contraste.
- SEO title y SEO description únicos.

