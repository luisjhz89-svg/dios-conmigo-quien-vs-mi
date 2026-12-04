# Dios conmigo, ¿quién vs mí?

Una aplicación de acompañamiento espiritual. Los usuarios comparten cómo
se sienten y reciben un versículo bíblico relevante para ese momento.

> "Si Dios es por nosotros, ¿quién contra nosotros?" — Romanos 8:31

## Qué hace (MVP)

- Pantalla de bienvenida con el propósito de la app.
- El usuario escribe cómo se siente o elige una emoción: tristeza, ansiedad,
  miedo, enojo, gratitud, soledad o esperanza.
- La app detecta la emoción por palabras clave y muestra un versículo
  bíblico real, con su cita (por ejemplo, Salmos 34:18 o Isaías 41:10).
- Historial de versículos recibidos, guardado solo en el dispositivo
  (localStorage, sin cuentas ni servidor por ahora).
- Pantalla de membresía con los precios aprobados.

## Cómo probarlo localmente

No necesita instalación ni servidor. Opción más simple:

```bash
cd dios-conmigo
python3 -m http.server 8000
```

Y abrir en el navegador: http://localhost:8000

También se puede abrir `index.html` directamente con doble clic, pero algunos
navegadores limitan el `localStorage` en archivos locales; con el servidor
local funciona igual en todos.

Para probar el bloqueo por fin de prueba, en la pantalla principal está el
botón "Simular fin de la prueba gratis (demo)". Para probar el desbloqueo,
en la pantalla de Membresía está "Activar suscripción (demo, no cobra)".

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Pantallas: inicio, versículo, historial y membresía |
| `styles.css` | Estilos de la app |
| `app.js` | Lógica: prueba de 7 días, bloqueo, historial y PayPal (estructura) |
| `verses.js` | Base de versículos por emoción (21 versículos reales, con cita) |
| `PRECIOS.md` | Precios aprobados |
| `LICENSE` | Licencia propietaria (no MIT) |
| `paypal-setup.md` | Qué falta para cobrar de verdad con PayPal |

## Precios (aprobados el 2026-12-04)

- Usuario: **$1 USD/mes** (opcional $10 USD/año), con **7 días gratis**.
- Iglesia u organización hasta 100 personas: **$9.99 USD/mes**.
- Iglesia u organización de 101 a 350 personas: **$19.99 USD/mes**.
- Uso del código con autoría visible: **$99 USD/año**.
- Uso del código en varios productos o sin autoría: **$299 USD/año**.
- Marca blanca o reventa: **desde $1,990 USD/año**, a tratar.

Detalle completo en `PRECIOS.md`.

## Licencia

Licencia propietaria. Copyright (c) 2026 Luis Javier Hernández Zúñiga.
Todos los derechos reservados. No es MIT: el uso comercial del código
requiere licencia. Ver `LICENSE`.

## Estado del proyecto

MVP funcional en el navegador, sin backend y sin cobro real. El botón de
suscripción de demostración no cobra nada. Para cobrar de verdad faltan:
cuenta PayPal Business, planes de suscripción en PayPal, las claves en
`app.js` y un backend de cuentas que verifique quién pagó. Detalle en
`paypal-setup.md`.

## Aviso

Contenido general de acompañamiento espiritual. No sustituye la ayuda de
un pastor, consejero o profesional de la salud. Si alguien está en crisis,
debe buscar ayuda profesional o pastoral de inmediato.
