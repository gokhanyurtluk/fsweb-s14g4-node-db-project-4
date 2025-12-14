/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('tarif').del();
  await knex('adim').del();
  await knex('adim_malzeme').del();
  await knex('malzeme').del();

  const [tuzData, kiymaData, soganData, domatesData] = await knex('malzeme').insert([
    {malzeme_isim : 'Tuz'},
    {malzeme_isim : 'Kıyma'},
    {malzeme_isim : 'Soğan'},
    {malzeme_isim : 'Domates'}
  ], ["malzeme_id"]);

  const[kofteData]= await knex('tarif').insert([
    {tarif_isim :'Kofte'}
  ], ["tarif_id"]);

  const[adim1, adim2,adim3] = await knex('adim').insert([
    {tarif_id : kofteData.tarif_id, adim_sirasi:1, adim_talimati:"1 adet soğanı soyun"},
    {tarif_id : kofteData.tarif_id, adim_sirasi:2, adim_talimati:"1 adet soğanı doğrayın"},
    {tarif_id : kofteData.tarif_id, adim_sirasi:3, adim_talimati:"500 g kıyma ekleyin"}
  ], ["adim_id"]);
  
 await knex('adim_malzeme').insert([
  {
   adim_id: adim1.adim_id, 
   malzeme_id: soganData.malzeme_id, 
   malzeme_adim_miktar: "1 adet",
   malzeme_adim_sira: 1
  },
  {
   adim_id: adim1.adim_id, 
   malzeme_id: domatesData.malzeme_id, 
   malzeme_adim_miktar: "1 adet",
   malzeme_adim_sira: 2
  },
  {
   adim_id: adim2.adim_id, 
   malzeme_id: tuzData.malzeme_id, 
   malzeme_adim_miktar: "1 çay kaşığı",
   malzeme_adim_sira: 1
  },
  {
   adim_id: adim3.adim_id, 
   malzeme_id: kiymaData.malzeme_id, 
   malzeme_adim_miktar: "500 g",
   malzeme_adim_sira: 1
  },

 ])

};
