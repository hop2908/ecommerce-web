import { Pool } from 'pg';

const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: 'hop29082004',
    database: 'clothes_db_15cc',
    port: 5432,
});

export default pool;



