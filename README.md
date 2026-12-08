# Programacion_web_l_m6

Esta aplicación web permite a los usuarios registrarse e iniciar sesión mediante formularios. Una vez autenticados, pueden acceder a su perfil personal, donde se muestra la información de su cuenta. Se utiliza Next.js para desarrollar la aplicación y json-server para almacenar y gestionar los usuarios.

**Ver proyecto:** [https://programacion-web-l-m6-liard.vercel.app/](https://programacion-web-l-m6-liard.vercel.app/)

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

4. Arranca Next.js en otro terminal:

```bash
npm run dev
```

5. Abre la página en el navegador mediante el puerto local que proporciona Next.js (normalmente `http://localhost:3000`).

## Despliegue

El proyecto está desplegado utilizando dos servicios:

- **Vercel:** aloja la aplicación desarrollada con Next.js.
- **Render:** aloja json-server, que proporciona la API para almacenar y consultar los usuarios.

La conexión entre ambos servicios se realiza mediante la variable de entorno `JSON_SERVER_URL`, que contiene la dirección de json-server.

## Uso de IA

Se ha utilizado ChatGPT como apoyo para resolver dudas, analizar errores y revisar posibles mejoras. Las propuestas se revisan y prueban antes de incorporarlas al proyecto.

Hice uso de la IA para comprender mejor algunas funcionalidades de Zod, como `safeParse()` y `discriminatedUnion()`, y para resolver dudas sobre la gestión de formularios con React Hook Form y la navegación entre páginas utilizando `router.push()`. También para desplegar la aplicación en vercel y render.

## Autopsia

1. Una de las decisiones que he tenido que tomar ha sido cómo organizar los formularios de inicio de sesión y registro. Al principo las tenía la idea de hacer los formulario separados, pero al final con uso de IA, me dio la idea de utilizar un único componente reutilizable (`Formulario.js`), que cambia sus campos y validaciones dependiendo de si se trata de un registro o de un inicio de sesión.
2. También he tenido que implementar la validación de los datos tanto en el cliente como en el servidor utilizando Zod, esto es por que el usuario podría modificar la página de lado del cliente para saltarse las comprobaciones, por lo que se vuelve a comprobar en el lado del servidor y así evitar que se envíen datos incorrectos a la API.
3. Por último, he tenido que aprender a desplegar la aplicación utilizando dos servicios diferentes, Vercel y Render, para conseguir que Next.js pudiera comunicarse con json-server fuera de mi entorno local.