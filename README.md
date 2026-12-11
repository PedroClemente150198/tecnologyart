# TecnologyArt · Web empresarial y portafolio

## Desarrollo

```sh
npm install
npm run dev
```

## Rutas

- `/`: página comercial de TecnologyArt, con servicios, planes web, diseño, marketing y consulta por WhatsApp.
- `/portafolio`: presentación profesional personal, sin enlaces desde la web empresarial y con `noindex, nofollow`. La URL no exige contraseña.
- `/portafolio#projects`: proyectos; también existen `#intro`, `#stack`, `#experience`, `#vision` y `#contact`.
- `/portafolio/explorar`: experiencia 3D, cargada bajo demanda.
- Otras rutas muestran una página de «Página no encontrada» cuando el servidor entrega la aplicación.

Las rutas se declaran en `src/App.tsx` con React Router. El modo de visualización se deriva de la ruta, por lo que se puede compartir, abrir en otra pestaña y navegar con atrás/adelante.

## Compilar y publicar

```sh
npm run build
npm run preview
```

Publicar **todo el contenido de `dist/` en la raíz del dominio**. Los recursos usan `/assets/`; no mover solamente el HTML a una subcarpeta.

La compilación genera `portafolio/index.html` y `portafolio/explorar/index.html` con el mismo punto de entrada y la etiqueta `noindex, nofollow` para las rutas del portafolio. Así las rutas conocidas admiten acceso directo y recarga en servidores estáticos que sirven `index.html` por directorio; algunos añaden una barra final a la URL. También se genera `404.html`, que los alojamientos compatibles pueden utilizar como página de error.

Si el alojamiento no sirve índices por directorio, configurar una reescritura interna para `/portafolio` y `/portafolio/explorar` hacia `/index.html`. Para mostrar la pantalla de error de la aplicación en cualquier ruta desconocida, el servidor debe entregar `404.html` o usar un fallback SPA. La configuración exacta depende del alojamiento.

## Verificación

```sh
npm run lint
npm run build
```

Comprobar también: acceso directo y recarga de ambas rutas, enlaces a secciones, atrás/adelante y regreso desde una dirección inexistente.

## Oferta comercial

Los planes web se definen en `src/components/BusinessPlans.tsx`. Los servicios de diseño y marketing y el selector de necesidades están en `src/components/PaginaWebEmpresarial/PaginaWebEmpresarial.tsx`. Las referencias de precios y decisiones de alcance se documentan en `PLANES-WEB.md`.

Para evitar el puerto de otros proyectos: `npm run dev -- --port 5180 --strictPort`. Abrir http://localhost:5180/. El formulario prepara una consulta en WhatsApp; no guarda datos ni envía mensajes automáticamente.
