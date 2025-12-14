/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable('adim', (table) => {
        table.increments('adim_id').primary();
        table.integer('adim_sirasi').notNullable();
        table.integer('tarif_id').notNullable()
        .references('tarif_id')
        .inTable('tarif')
        .onDelete('CASCADE');
        table.string('adim_talimati').notNullable();
    })
      
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema.dropTableIfExists('adim');
  
};

