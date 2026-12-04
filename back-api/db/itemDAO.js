import {ConnectionProvider} from './connection.js';



export async function testConnection() {
    const client = ConnectionProvider.getInstance();
    const result = await client.query('SELECT 1');
    console.log(result.rows);
}

export async function getItems(pageNumber) {
    const client = ConnectionProvider.getInstance();
    const items = [];
}

