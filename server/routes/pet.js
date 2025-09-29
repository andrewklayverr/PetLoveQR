const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const QRCode = require('qrcode');
const multer = require('multer');
const { storage } = require('../cloudinary'); 

const upload = multer({ storage });

router.post('/pet/create', upload.single('photo'), async (req, res) => {
  try {
    const { petName, ownerName, startDate, message, musicUrl } = req.body;
    const photoUrl = req.file.path; 

    const newPet = new Pet({
      petName,
      ownerName,
      startDate,
      message,
      musicUrl,
      photos: [photoUrl],
    });

    await newPet.save();
    res.json({ id: newPet._id });
  } catch (err) {
    console.error('Erro ao criar pet:', err);
    res.status(500).json({ error: 'Erro ao criar pet' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) {
      return res.status(404).json({ erro: 'Pet não encontrado' });
    }
    res.json(pet);
  } catch (erro) {
    console.error('Erro ao buscar pet:', erro);
    res.status(500).json({ erro: 'Erro ao buscar pet' });
  }
});

module.exports = router;
