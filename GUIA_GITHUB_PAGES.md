# Guía Completa: Subir Portafolio a GitHub Pages

## 📋 Requisitos Previos
- Tener Git instalado en tu computadora
- Tener una cuenta en GitHub (crea una en https://github.com si no tienes)
- Tu carpeta local del portafolio lista
---
## 🚀 PASO 1: Inicializar un Repositorio Git Local

Abre la terminal (PowerShell, CMD o GitBash) en la carpeta de tu portafolio y ejecuta:

```bash
cd "d:/Ciclo_6/C6 - Consultoria y Desarrollo Profesional/Portafolio"
git init
```

Esto crea una carpeta oculta `.git` que gestiona el control de versiones.

---

## 📁 PASO 2: Configurar Git (Primera vez)

Si es la primera vez que usas Git, configura tu nombre y email:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

Ejemplo:
```bash
git config --global user.name "Beatriz Coaquira"
git config --global user.email "beatriz.coaquira@tecsup.edu.pe"
```

---

## 📝 PASO 3: Agregar Archivos al Repositorio

Agrega todos tus archivos del portafolio:

```bash
git add .
```

Verifica que los archivos estén listos:

```bash
git status
```

Deberías ver algo como:
```
On branch master
Changes to be committed:
  new file:   index.html
  new file:   styles.css
  new file:   script.js
  new file:   Logo.png
```

---

## 💾 PASO 4: Hacer el Primer Commit

Crea tu primer commit (versión guardada):

```bash
git commit -m "Portafolio profesional inicial - Dark Mode con tecnologías Backend y Mobile"
```

---

## 🌐 PASO 5: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Rellena los datos:
   - **Repository name**: `beatriz-coaquira-portafolio` (o el nombre que prefieras)
   - **Description**: "Mi portafolio web personal - Diseño y Desarrollo de Software"
   - **Visibility**: Selecciona **Public**
   - **Initialize this repository with**: Déjalo vacío (ya tienes archivos locales)
3. Haz clic en **"Create repository"**

---

## 🔗 PASO 6: Conectar Repositorio Local con GitHub

GitHub te dará instrucciones. Ejecuta estos comandos en tu terminal:

```bash
git remote add origin https://github.com/TU_USUARIO/beatriz-coaquira-portafolio.git
```

Reemplaza `TU_USUARIO` con tu usuario de GitHub.

Ejemplo:
```bash
git remote add origin https://github.com/beatrizcoaquira/beatriz-coaquira-portafolio.git
```

---

## ⬆️ PASO 7: Subir tu Código a GitHub

Sube tus archivos al repositorio remoto:

```bash
git branch -M main
git push -u origin main
```

Se te pedirá autenticación. Opciones:

### Opción A: Con Token (Recomendado)
1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Crea un nuevo token con permisos `repo` y `workflow`
3. Copia el token
4. En la terminal, pega el token cuando te lo pida

### Opción B: Con GitHub CLI (Más fácil)
```bash
gh auth login
```

### Opción C: Configurar SSH
Si prefieres, genera una clave SSH en GitHub.

---

## 📰 PASO 8: Habilitar GitHub Pages

1. Ve a tu repositorio en GitHub
2. Haz clic en **Settings** (engranaje superior derecho)
3. En el menú izquierdo, selecciona **Pages**
4. En "Source", selecciona:
   - Branch: **main**
   - Folder: **/ (root)**
5. Haz clic en **Save**

GitHub procesará tu sitio (tarda ~1-2 minutos)

---

## 🎉 PASO 9: Ver tu Portafolio en Línea

Después de que GitHub Pages procese tu sitio, verás un mensaje como:

> "Your site is published at: https://tu-usuario.github.io/beatriz-coaquira-portafolio/"

¡Listo! Tu portafolio es público.

---

## 📍 URL Final de tu Portafolio

```
https://TU_USUARIO.github.io/beatriz-coaquira-portafolio/
```

Ejemplo:
```
https://beatrizcoaquira.github.io/beatriz-coaquira-portafolio/
```

---

## ✏️ PASO 10: Actualizar tu Portafolio en el Futuro

Cada vez que hagas cambios:

```bash
# 1. Ver qué cambió
git status

# 2. Agregar cambios
git add .

# 3. Hacer commit
git commit -m "Descripción de los cambios"

# 4. Subir a GitHub
git push
```

---

## 🐛 Solución de Problemas Comunes

### ❌ Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/nombre-repo.git
```

### ❌ Error: "fatal: not a git repository"
Asegúrate de estar en la carpeta correcta:
```bash
cd "d:/Ciclo_6/C6 - Consultoria y Desarrollo Profesional/Portafolio"
git init
```

### ❌ GitHub Pages no se actualiza
- Espera 2-3 minutos
- Limpia el caché del navegador (Ctrl+Shift+Delete)
- Verifica que el archivo `index.html` esté en la raíz

### ❌ Error de autenticación
Usa GitHub CLI para autenticarte fácilmente:
```bash
gh auth login
```

---

## 📚 Comandos Git Útiles

```bash
# Ver estado
git status

# Ver historial de cambios
git log

# Ver rama actual
git branch

# Cambiar de rama
git checkout nombre-rama

# Ver configuración
git config --global --list

# Deshacer último commit (si no lo subiste)
git reset --soft HEAD~1
```

---

## 🎯 Resumen Rápido (Para la próxima vez)

```bash
cd "d:/Ciclo_6/C6 - Consultoria y Desarrollo Profesional/Portafolio"
git add .
git commit -m "Tu mensaje aquí"
git push
```

---

## 💡 Consejos Finales

✅ **Haz commits frecuentes** - Cada vez que añadas algo nuevo
✅ **Escribe buenos mensajes** - Describe qué cambió
✅ **Usa `.gitignore`** - Para excluir archivos innecesarios
✅ **Crea ramas** - Para trabajar en nuevas características sin afectar `main`
✅ **Lee el README.md en GitHub** - GitHub te dará instrucciones personalizadas

---

## 🔐 Seguridad

⚠️ **NUNCA** hagas push de:
- Contraseñas o tokens
- Archivos de configuración sensibles
- Archivos grandes (>100MB)

---

¡Tu portafolio estará visible públicamente en GitHub Pages! 🚀
