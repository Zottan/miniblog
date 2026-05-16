const request = require('supertest');
const app = require('../server');

describe('API tesztek', () => {

    test('GET / működik', async () => {

        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('GET /posts működik', async () => {

        const response = await request(app).get('/posts');

        expect(response.statusCode).toBe(200);
    });

});