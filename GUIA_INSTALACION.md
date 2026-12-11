# Observatorio Federal ODS · UTN Sustentable

## 1. Crear Supabase
1. Entrá a https://supabase.com/dashboard y creá un proyecto nuevo.
2. Elegí nombre, región y contraseña de base de datos. Activá Data API si se te consulta.
3. En SQL Editor, elegí New query, pegá el contenido entero de supabase.sql y ejecutá Run.
4. En Settings / API (o Connect / API Keys), copiá la URL del proyecto y la clave service_role (legacy JWT). No uses la clave anon. La clave service_role es secreta: nunca la publiques ni la envíes por chat.
5. Las 107 iniciativas originales ya están dentro de app/initial-projects.json. No hace falta importarlas nuevamente. La tabla guarda las nuevas iniciativas.

## 2. Subir a GitHub y Vercel
1. Descomprimí el ZIP. Creá un repositorio privado en GitHub y subí los archivos contenidos en la carpeta, incluida app, components, lib, hooks, public, vendor y los archivos de configuración. No subas claves ni node_modules.
2. En https://vercel.com/new elegí Import Git Repository, seleccioná el repositorio y el preset Next.js. La raíz debe ser la carpeta que contiene package.json.
3. Antes de Deploy, en Environment Variables agregá:
   - SUPABASE_URL: URL del proyecto Supabase.
   - SUPABASE_SERVICE_ROLE_KEY: clave service_role de Supabase.
4. Seleccioná Deploy. Vercel ejecutará npm/pnpm install y el comando build definido en package.json.
5. Abrí el dominio asignado. Si agregás variables después, hacé Redeploy para aplicarlas.

## 3. Comprobación final
1. Verificá que se vean las 107 iniciativas y 20 regionales iniciales.
2. Filtrá por ODS y regional, seleccioná un marcador y una iniciativa.
3. Abrí Registrar proyecto. El listado del mapa debe quedar debajo del modal.
4. Cargá un proyecto de prueba con los campos completos y al menos un ODS. Confirmá que aparece y permanece al recargar. En Supabase, Table Editor, tabla projects, comprobá el registro. Eliminá exclusivamente el registro de prueba cuando termines.
5. Compartí el enlace con Rectorado. La consulta y la carga son públicas. Las nuevas iniciativas aparecen con estado pendiente de validación; esta versión no incluye panel de aprobación. Los correos no se devuelven en la API pública.

## 4. Desarrollo local (opcional)
Con Node.js 22 instalado, ejecutá pnpm install. Copiá .env.example a .env.local, completá los valores y ejecutá pnpm dev. Abrí http://localhost:3000.

## Notas
La cartografía usa Leaflet y OpenStreetMap a través de Internet. Las ubicaciones corresponden aproximadamente a las sedes regionales, no al lugar exacto de ejecución. La versión inicial proviene de la hoja consolidada del Excel; los datos no informados no se inventaron. Para producción institucional conviene implementar cuentas individuales y validación previa a la publicación.
