const { DataSource } = require('typeorm');
const { HealthCheck } = require('../models/models');

let dataSourceOptions = {};

dataSourceOptions = {
  type: 'postgresql',
  host: process.env.DB_HOST || 'ep-hidden-sun-a1fw5ux9-pooler.ap-southeast-1.aws.neon.tech',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'neondb_owner',
  password: process.env.DB_PASSWORD || 'npg_c8Y5jpHZDVeE',
  database: process.env.DB_NAME || 'postgres',
  synchronize: process.env.NODE_ENV === 'production',
  logging: process.env.NODE_ENV === 'production',
  ssl: {
    rejectUnauthorized: false, // For AWS RDS and other cloud databases
  },
  extra: {
    ssl: {
      rejectUnauthorized: false,
    },
  },
  entities: [HealthCheck],
  migrations: ['src/migrations/*.js'],
  subscribers: ['src/subscribers/*.js'],
};


const AppDataSource = new DataSource(dataSourceOptions)

const initializeDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log('✅ PostgreSQL database connection established successfully');
  } catch (error) {
    console.error('❌ Error during database initialization:', error);
    throw error;
  }
};

module.exports = { AppDataSource, initializeDatabase };