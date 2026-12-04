# PayPal Subscriptions — qué falta para cobrar de verdad

Este MVP **no cobra nada**. El botón "Activar suscripción (demo)" solo simula
la aprobación, para probar el desbloqueo. Para cobrar de verdad hacen falta
estos pasos, en este orden. Nada de esto está hecho todavía.

## 1. Cuenta PayPal Business (Luis)

1. Crear o usar una cuenta **PayPal Business** a nombre del dueño del proyecto.
2. Verificar la cuenta (banco, identidad e impuestos, según lo pida PayPal).
3. Entrar a https://developer.paypal.com/ y crear una app (My Apps & Credentials).
4. Copiar el **Client ID** de sandbox y, aparte, el de producción (live).
   Nunca copiar el Secret en el código del navegador: el Secret solo va en
   el backend.

## 2. Planes de suscripción en PayPal (uno por precio)

En PayPal Business > Subscriptions / Recurring Payments, crear un plan por
cada precio aprobado (ver PRECIOS.md):

| Plan | Precio |
|---|---|
| Usuario mensual | $1 USD/mes |
| Usuario anual (opcional) | $10 USD/año |
| Iglesia hasta 100 personas | $9.99 USD/mes |
| Iglesia 101–350 personas | $19.99 USD/mes |

Los planes de uso del código ($99/año, $299/año y marca blanca) no son
suscripciones de usuario de la app: se cobran por acuerdo y licencia, no
con el botón de PayPal de la app. Ver LICENSE.

De cada plan, copiar su **Plan ID** (empieza con `P-...`). No inventar Plan IDs:
si no existen en PayPal, el botón de suscripción falla.

## 3. Pegar las claves en el código

En `app.js`, objeto `PAYPAL_CONFIG`:

```js
const PAYPAL_CONFIG = {
  clientId: "PEGAR_AQUI_EL_CLIENT_ID",   // sandbox primero, live después
  planIds: {
    usuarioMensual: "P-...",   // Plan ID real de PayPal
    usuarioAnual: "P-...",
    iglesia100: "P-...",
    iglesia350: "P-...",
  },
  environment: "sandbox",      // cambiar a "live" solo en producción
};
```

Con las claves puestas, `renderPaypalBox()` en `app.js` detecta que ya hay
configuración y es ahí donde se cargan los botones reales de PayPal
(`paypal.Buttons()` con `createSubscription`). El SDK de PayPal se carga
desde `https://www.paypal.com/sdk/js?client-id=...` con el Client ID real.

## 4. Backend de cuentas (imprescindible para cobrar en serio)

Hoy la suscripción vive solo en `localStorage` de cada navegador: cualquiera
podría activarla borrando datos. Para cobrar de verdad hace falta un backend
que:

- registre cuentas de usuario (correo y contraseña, o inicio de sesión),
- reciba el webhook de PayPal cuando una suscripción se crea, se paga, se
  cancela o falla (`PAYMENT.SALE.COMPLETED`, `BILLING.SUBSCRIPTION.CANCELLED`, etc.),
- guarde qué usuario tiene suscripción activa y hasta cuándo,
- bloquee el contenido cuando la suscripción vence o se cancela,
- gestione el periodo de prueba de 7 días por cuenta (no por navegador).

Sin backend no hay forma segura de saber quién pagó. No se recomienda
ponerlo en producción solo con el front-end de este MVP.

## 5. Pruebas antes de cobrar

1. Probar todo en sandbox con cuentas de prueba de PayPal.
2. Verificar: prueba de 7 días, bloqueo al terminar, pago, desbloqueo,
   cancelación y vencimiento.
3. Cambiar a live solo cuando sandbox funcione de punta a punta.

## Resumen de lo que NO está hecho

- [ ] Cuenta PayPal Business verificada
- [ ] Client ID (sandbox y live)
- [ ] Plan IDs de PayPal para los 4 planes de la app
- [ ] Backend de cuentas y webhooks de PayPal
- [ ] Carga real del SDK y botones de PayPal (hoy solo hay estructura)
