const db = require('../../db-config');

function transform(data) {
    const grouped ={};
    data.foreach(item => {
        const {tarif_id, tarif_isim, adim_id, adim_talimati} = item;
        if(!grouped[tarif_id]) {
            grouped[tarif_id] = {
                tarif_id,
                tarif_isim,
                adimlar: {}
            }
        }
        if(!grouped[tarif_id].adimlar[adim_id]) {
            grouped[tarif_id].adimlar[adim_id] = {
                adim_id,
                adim_talimati,
                malzemeler: []
            };
        }
        grouped[tarif_id].adimlar[adim_id].malzemeler.push(
        {
            malzeme_adim_miktar: item.malzeme_adim_miktar,
            malzeme_adim_sira: item.malzeme_adim_sira,
            malzeme_id: item.malzeme_id,
            malzeme_isim: item.malzeme_isim 

        }
     );
   })
      return Object.values(grouped).map(tarif => ({
        ...tarif,
        adimlar: Object.values(tarif.adimlar)
      }))[0];

}

const idyeGoreTarifGetir = async(tarif_id) => {
    const tarif = await db('tarif')
    .select('tarif.tarif_id',
       'adim.adim_id',
       'adim.adim_talimati',
       'adim_malzeme.malzeme_adim_miktar',
       'adim_malzeme.malzeme_adim_sira',
       'adim_malzeme.malzeme_id',
       'malzeme.malzeme_isim'
    )
    .where('tarif_id', tarif_id)
    .leftJoin('adim', 'adim.tarif_id', 'tarif.tarif_id')
    .leftJoin('adim_malzeme', 'adim_malzeme.adim_id', 'adim.adim_id')
    .leftJoin('malzeme', 'malzeme.malzeme_id', 'adim_malzeme.malzeme_id')
    .orderBy('adim.adim_sirasi', 'asc')
    .orderBy('adim_malzeme.malzeme_adim_sira', 'asc')

    return transform(tarif);
}

const tarifEkle = async(tarif) => {
    const newTarif = await db(tarif).insert({
        tarif_isim : tarif.tarif_isim
    }, ['tarif_id']);

    const newTarifId = newTarif[0].tarif_id;
    const adimlar = tarif.adimlar;

    await Promise.all(adimlar.map(async(adim) => {
        const newAdim = await db('adim').insert({
            tarif_id: newTarifId,
            adim_sirasi: adim.adim_sirasi,
            adim_talimati: adim.adim_talimati,
        }, ['adim_id']);

    const newAdimId = newAdim[0].adim_id;
    await Promise.all(adim.malzemeler.map(async(malzeme) => {
        await db('adim_malzeme').insert({
            adim_id: newAdimId,
            malzeme_id:malzeme.malzeme_id,
            malzeme_adim_miktar: malzeme.malzeme_adim_miktar,
            malzeme_adim_sira: malzeme.malzeme_adim_sira
        })
    }))

    }))

    return idyeGoreTarifGetir(newTarifId);
}

module.exports = {
    idyeGoreTarifGetir,
    tarifEkle
}
    
    
