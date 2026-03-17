# 📸 Foto Talento - API de Subida de Imágenes (M8 AE3)

Este proyecto implementa un servidor de subida de imágenes utilizando **Node.js**, **Express** y **Multer**, con validaciones estrictas en el backend y una interfaz dinámica con **Bootstrap 5**.

## 🛠️ Tecnologías y Requisitos
- **Backend**: Express + Multer. 
- **Validaciones**: Límite de 5MB y filtros de tipo MIME (JPG, PNG, GIF). 
- **Persistencia**: Almacenamiento local en carpeta `/uploads` con nombres únicos basados en `Date.now()`. 
- **Frontend**: Formulario con `multipart/form-data` y respuesta mediante Fetch API.

## 🚀 Instrucciones de Instalación

1.  **Instalar dependencias**:
    ```bash
    npm install
    ```
2.  **Iniciar el servidor**:
    ```bash
    npm run dev
    ```
    Accede a: `http://localhost:3000`

## 📋 Criterios de Validación Implementados

| Criterio | Detalle de Implementación | Código HTTP |
| :--- | :--- | :--- |
| **Éxito** | Imagen válida guardada con nombre único. | `201 Created` |
| **Tamaño** | Rechazo de archivos que superen los 5MB. | `400 Bad Request` |
| **Formato** | Solo se permiten tipos `image/jpeg`, `image/png` y `image/gif`. | `415 Unsupported Media Type` |
| **Campo** | El archivo debe enviarse bajo el nombre de campo `foto`. | `400 Bad Request` |

## 🧪 Ejemplo de Respuesta (JSON)
Al subir una imagen con éxito, el servidor retorna: 
```json
{
  "ok": true,
  "mensaje": "¡Imagen subida correctamente!",
  "archivo": "1696100000000.jpg",
  "ruta": "/uploads/1696100000000.jpg"
}
```

## 📁 Estructura del Proyecto
- `/public: Contiene el index.html (Frontend).`
- `/uploads: Directorio donde se almacenan las imágenes físicas.`
- `server.js: Lógica del servidor y middlewares de Multer.`

---

## 👩🏻‍💻 Autora
Jenoveva Quijada
