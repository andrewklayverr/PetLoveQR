const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const QRCode = require('qrcode');

router.post('/create', async (req, res) => {
  try {
    const dadosDoPet = req.body;
    const novoPet = new Pet(dadosDoPet);
    await novoPet.save();

    const linkDoPet = `https://petloveqr.com/pet/${novoPet._id}`;
    const qrCodeGerado = await QRCode.toDataURL(linkDoPet);
    novoPet.qrCodeUrl = qrCodeGerado;
    await novoPet.save();

    res.status(201).json({
      mensagem: 'Pet criado com sucesso!',
      pet: novoPet
    });

  } catch (erro) {
    console.error('Erro ao criar pet:', erro);
    res.status(500).json({ erro: 'Não foi possível criar o pet' });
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

/*router.put('/:id', async (req, res) => {
  try {
    const petId = req.params.id;
    const novosDados = req.body;

    const petAtualizado = await Pet.findByIdAndUpdate(petId, novosDados, {
      new: true,
      runValidators: true
    });

    if (!petAtualizado) {
      return res.status(404).json({ erro: 'Pet não encontrado' });
    }

    res.json({
      mensagem: 'Pet atualizado com sucesso!',
      pet: petAtualizado
    });
  } catch (erro) {
    console.error('Erro ao atualizar pet:', erro);
    res.status(500).json({ erro: 'Erro ao atualizar pet' });
  }
});*/

module.exports = router;
