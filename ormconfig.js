module.exports = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  password: 'Pass123',
  database: 'postgres',
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],
  cli: {
    migrationsDir: 'src/migrations',
  },
};
