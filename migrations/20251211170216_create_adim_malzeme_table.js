/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable('adim_malzeme', (table) => {
        table.increments('adim_malzeme_id').primary();
        table.integer('adim_id').notNullable()
        .references('adim_id')
        .inTable('adim')
        .onDelete('CASCADE');

        table.integer('malzeme_id').notNullable()
        .references('malzeme_id')
        .inTable('malzeme')
        .onDelete('CASCADE');

        table.string('malzeme_adim_miktar')
        .notNullable();

        table.integer('malzeme_adim_sira')
        .notNullable();     

    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('adim_malzeme');
};
