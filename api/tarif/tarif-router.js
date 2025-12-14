const express = require('express');
const TarifModel = require('./tarif-model');

const router = express.Router();

router.get('/:id', (req,res) => {
TarifModel.idyeGoreTarifGetir(req.params.id)
.then(tarif => res.json(tarif)).catch(err => res.status(500).json(err))
})

router.post('/', (req,res) => {
    TarifModel.tarifEkle(req.body)
    .then(tarif => res.json(tarif))
    .catch(err => res.status(500).json(err))

})


module.exports = router;
