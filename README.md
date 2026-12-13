# Gil Barber Studio

Landing page estática para Gil Barber Studio, Maracay, Venezuela. Desarrollada por JC Electrónicos.

## Desarrollo local

```bash
npm install
npm run dev
```

## Publicar en GitHub Pages

1. Crea un repositorio llamado `gil-barber-studio` en tu cuenta de GitHub.
2. Sube este proyecto a la rama `main`.
3. En **Settings > Pages**, selecciona **GitHub Actions** como fuente.
4. El workflow publicará automáticamente la carpeta `dist` en cada actualización.

Los datos comerciales editables están centralizados en `src/main.js`. La dirección exacta y el catálogo completo permanecen pendientes de confirmación.

## Guardado de promociones en Google Sheets

1. Crea una hoja de cálculo y una pestaña llamada `Solicitudes`.
2. En **Extensiones > Apps Script**, pega `backend/apps-script.js`.
3. Implementa como **Aplicación web**, ejecutando como tu cuenta y permitiendo acceso a cualquiera.
4. Copia la URL `/exec` y colócala en `PROMO_ENDPOINT` dentro de `src/main.js`.
5. Vuelve a ejecutar `npm run build` y sube el cambio a GitHub.

El backend guarda solo solicitudes de `promo_10`, normaliza correo y teléfono y rechaza duplicados por correo o teléfono. La clave `solicitud_promo_10_v1` evita reenvíos desde el mismo navegador.
