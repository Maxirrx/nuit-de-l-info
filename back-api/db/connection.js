import { Client } from 'pg'

export class ConnectionProvider {
    static client = new Client({
        user: 'user',
        password: 'password',
        host: 'localhost',
        port: 5432,
        database: 'mydb',
    })
    static INSTANCE;

    static getInstance() {
        if (!ConnectionProvider.INSTANCE) {
            ConnectionProvider.client.connect();
            ConnectionProvider.INSTANCE = ConnectionProvider.client;
        }
        return ConnectionProvider.INSTANCE;
    }


}