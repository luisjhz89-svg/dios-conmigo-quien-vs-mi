# God With Me — app móvil (Capacitor)

Envoltorio Capacitor 9 de la app web "Dios conmigo, ¿quién vs mí?" (MVP:
versículos + membresía; los 3 botones de chat y el botón SOS son planes
futuros, aún no están en el código).

- App ID: `com.luisjhz89.diosconmigo`
- Nombre: God With Me, Who Against Me?
- Versión: 1.0.0 (versionCode 1)

## Archivos

| Ruta | Qué es |
|---|---|
| `www/` | La app web tal como se empaqueta (copia con adaptaciones móviles: viewport-fit, theme-color, manifest) |
| `capacitor.config.json` | appId, appName, webDir `www` |
| `package.json` / `package-lock.json` | Dependencias Capacitor 9 + `@capacitor/assets` |
| `assets/icon.svg` | Ícono de la app (cruz dorada sobre fondo oscuro), fuente para generar los íconos nativos |
| `assets/splash.svg` | Pantalla de inicio (splash) |

## Los proyectos nativos NO están en el repo

Las carpetas `android/` e `ios/` se **generan en cada compilación** (en la
nube con GitHub Actions o en local con `npx cap add android/ios`) y no se
suben a GitHub: contienen archivos binarios y se regeneran desde `www/`.
Por eso no verás `android/` ni `ios/` aquí.

## Compilación en la nube (GitHub Actions)

- **Android:** `.github/workflows/android.yml` — compila el AAB **debug**
  (sin firmar, con la clave debug automática) y lo publica como artefacto
  `dios-conmigo-debug-aab`. Se ejecuta al hacer push a `main` o a
  `build/android-cloud`, o manualmente en Actions.
- **iOS:** `.github/workflows/ios.yml` — solo valida que el proyecto Xcode
  compila sin firmar. No produce IPA.

Ver `BUILD-NUBE.md` (en `~/workspace/dios-conmigo-mobile/`) para qué falta
para el AAB firmado de producción (keystore) y para el IPA (certificados
Apple, cuenta Apple Developer $99/año).

## Compilación en local (si tienes Android Studio / Mac)

```bash
cd mobile
npm ci
npx cap add android   # solo la primera vez
npx cap add ios       # solo la primera vez, en Mac
npx cap sync          # después de cada cambio en www/
npx @capacitor/assets generate --iconBackgroundColor '#1f1a14' --splashBackgroundColor '#1f1a14'
cd android && ./gradlew bundleDebug   # AAB debug
```

## Flujo de cambios

1. Edita la app web (en la raíz del repo o en `mobile/www/`) y mantén
   ambas copias sincronizadas.
2. Haz push: los workflows compilan solos.
3. Descarga el AAB desde Actions > la ejecución > Artifacts.
