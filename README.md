# isoka.dev — Portfolio & Laboratorio Personal

Sitio estático personal, CV y vitrina de proyectos de **Ignacio Senra** para `isoka.dev`, construido con HTML, CSS y JavaScript puro (sin build ni dependencias de runtime).

## Estructura del proyecto

```text
.
├── index.html          # Página principal (Hero, Lab, CV, Stack, Contacto)
├── css/
│   ├── themes.css      # Tokens de los 3 temas (Washi, Noche, Zen)
│   └── styles.css      # Layout responsivo y transiciones
├── js/
│   ├── data.js         # Proyectos, experiencia, educación, idiomas y stack
│   ├── i18n.js         # Diccionario trilingüe (ES / EN / 日本語)
│   ├── totoro.js       # Crossfade entre las 3 ilustraciones de Totoro
│   ├── ambient.js      # Partículas sutiles en canvas según el tema activo
│   └── main.js         # Orquestación de temas, idioma, render y UI
├── assets/
│   ├── images/         # Ilustraciones de Totoro (ink, watercolor, blue)
│   └── CV-Senra-Ignacio-EN.pdf
├── Dockerfile
├── docker-compose.yml
└── nginx.conf
```

## Cómo agregar futuros proyectos

1. Sumá una entrada al arreglo `PROJECTS` en `js/data.js` con su `subdomain`, `url`, `repo`, `status` y claves de traducción.
2. Agregá el título y descripción en los idiomas `es`, `en` y `ja` dentro de `TRANSLATIONS.projects` en `js/i18n.js`.

## Desarrollo local

Podés levantar un servidor estático rápido con cualquiera de estas opciones:

```bash
python3 -m http.server 8765
# o con Node:
npx serve .
```

## Despliegue en VPS con Docker + Caddy

El proyecto incluye un `Dockerfile` basado en `nginx:1.27-alpine` y un `docker-compose.yml` pensado para conectarse a la misma red Docker externa de tu contenedor de Caddy (sin exponer puertos en el host).

### 1. Verificar el nombre de la red Docker de Caddy en el VPS

```bash
docker network ls
```

Si tu red se llama distinto a `caddy_net` (por ejemplo `proxy` o `caddy`), podés pasarla con `CADDY_NETWORK` o crear un `.env` junto al `docker-compose.yml`:

```bash
echo "CADDY_NETWORK=nombre_de_tu_red" > .env
```

### 2. Levantar el contenedor en el VPS

```bash
git clone <URL_DE_TU_REPO> isoka-site
cd isoka-site
docker compose up -d --build
```

Para actualizar después de un `git pull`:

```bash
git pull && docker compose up -d --build
```

### 3. Configurar `Caddyfile`

Agregá este bloque en tu `Caddyfile` y recargá Caddy (`docker exec <contenedor_caddy> caddy reload --config /etc/caddy/Caddyfile`):

```caddyfile
www.isoka.dev {
    redir https://isoka.dev{uri} permanent
}

isoka.dev {
    reverse_proxy isoka-site:80
}
```

### Alternativa sin contenedor Nginx

Como es un sitio 100% estático, si preferís evitar el contenedor `isoka-site`, podés montar la carpeta del repo como volumen dentro del propio contenedor de Caddy y usar:

```caddyfile
isoka.dev {
    root * /srv/isoka-site
    encode zstd gzip
    file_server
}
```
