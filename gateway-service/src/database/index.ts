import dotenv from 'dotenv';
import { Options, Sequelize } from 'sequelize';

dotenv.config();
const { DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME } = process.env;

const sequelize = new Sequelize(<Options>{
  host: DB_HOST,
  port: Number(DB_PORT),
  username: DB_USERNAME,
  password: DB_PASSWORD,
  dialect: 'postgres',
  database: DB_NAME,
  logging: false,
});

export { sequelize as Database };
