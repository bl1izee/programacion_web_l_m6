# Programacion_web_l_m6

Esta aplicación web permite a los usuarios registrarse e iniciar sesión mediante formularios. Una vez autenticados, pueden acceder a su perfil personal, donde se muestra la información de su cuenta. Se utiliza Next.js para desarrollar la aplicación y json-server para almacenar los usuarios.

**Ver proyecto:** [https://programacion-web-l-m6-xi.vercel.app/login](https://programacion-web-l-m6-xi.vercel.app/login)

## Cómo probarlo

1. Clona el repositorio.
2. Instala las dependencias con:

```bash
npm install
```

3. Arranca json-server en un terminal:

```bash
npx json-server db.json --port 3001
```

4. Arranca el servidor de Next.js en otro terminal:

```bash
npm run dev
```

5. Abre la página en el navegador mediante el puerto local que proporciona Next.js (normalmente `http://localhost:3000`).

## Uso de IA

Se ha utilizado ChatGPT como apoyo para resolver dudas, analizar errores y revisar posibles mejoras. Las propuestas se revisan y prueban antes de incorporarlas al proyecto.

Hice uso de la IA para comprender mejor algunas funcionalidades de Zod, como `safeParse()` y `discriminatedUnion()`, y para resolver dudas sobre la navegación entre páginas utilizando `router.push()`.

## Autopsia

1. Una de las decisiones que he tenido que tomar ha sido cómo organizar los formularios de inicio de sesión y registro. Finalmente, decidí utilizar un único componente reutilizable (`Formulario.js`), que cambia sus campos y validaciones dependiendo de si se trata de un registro o de un inicio de sesión.

2. También he tenido que implementar la validación tanto en el cliente como en el servidor para evitar que se envíen datos incorrectos a la API y controlar situaciones como usuarios o correos electrónicos duplicados.