import dotenv from 'dotenv';
import { Options, Sequelize } from 'sequelize';
import User from './models/user.model';
dotenv.config();
const { DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME } = process.env;

const sequelize = new Sequelize(<Options>{
    host: DB_HOST,
    port: Number(DB_PORT),
    username: DB_USERNAME,
    password: DB_PASSWORD,
    database: DB_NAME,
    dialect: 'postgres',
    logging: false,
})

let models = [
    User
]

models.forEach(model => model.initialize(sequelize))

const connectionDb = async (): Promise<void> => {
    try {
        await sequelize.authenticate()
        await sequelize.sync({ alter: true, force: false })
        console.log('Connection has been established successfully.')
    } catch (error) {
        console.log('Unable to connect to the database:', error)
    }
}

export {
    User as UserModel,
    connectionDb,
    sequelize as Database
}