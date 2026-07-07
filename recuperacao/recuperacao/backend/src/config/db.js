import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'senai_testes_rec',
    password: 'JesusVem',
});

export const query = (text, params) => pool.query(text, params);