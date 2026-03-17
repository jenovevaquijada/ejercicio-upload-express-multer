const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = 3000;

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}${ext}`);
  }
});

const fileFilter = (_req, file, cb) => {
  const ok = /image\/(jpeg|png|gif)/.test(file.mimetype);
  if (ok) {
    cb(null, true);
  } else {
    cb(new Error('Tipo de archivo no permitido. Solo jpg, jpeg, png, gif.'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
});

app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOAD_DIR));

app.post('/upload', upload.single('foto'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ ok: false, mensaje: 'No se seleccionó ninguna imagen.' });
    }
    res.status(201).json({
      ok: true,
      mensaje: '¡Imagen subida con éxito!',
      archivo: req.file.filename,
      ruta: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error interno en el servidor.' });
  }
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ ok: false, mensaje: 'La imagen es demasiado grande. Máximo 5MB.' });
    }
    return res.status(400).json({ ok: false, mensaje: err.message });
  }
  if (err) {
    return res.status(415).json({ ok: false, mensaje: err.message });
  }
  next();
});

app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));