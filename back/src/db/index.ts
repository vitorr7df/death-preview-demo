import { Sequelize } from 'sequelize'

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  console.error('❌ DATABASE_URL não encontrada no arquivo .env')
  console.error('📝 Verifique se o arquivo back/.env existe e contém DATABASE_URL=...')
  process.exit(1)
}

console.log('🔗 Conectando ao banco:', databaseUrl.replace(/:[^:@]*@/, ':****@'))

export const sequelize = new Sequelize(databaseUrl, {
  dialect: 'postgres',
  logging: process.env.DB_LOGGING === 'true' ? console.log : false,
  dialectOptions: {
    ssl: process.env.DB_SSL === 'true' ? { require: true, rejectUnauthorized: false } : undefined
  }
})

export const initDatabase = async () => {
  await sequelize.authenticate()
  // alter: true vai ajustar as tabelas sem apagar dados
  await sequelize.sync({ alter: true })
  console.log('🗄️ Database sincronizado com sucesso!')
}


