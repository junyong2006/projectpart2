const request = require('supertest');
const express = require('express');
const { viewPosts, viewSinglePost } = require('../utils/junyongUtil.js');
const data = require('../utils/resources.json');

const app = express();
app.use(express.json());

app.get('/view-posts', viewPosts);
app.get('/view-posts/:id', viewSinglePost);

describe('API Tests - Junyong Feature', () => {

    test('GET /view-posts returns array of posts', async () => {
        const response = await request(app).get('/view-posts');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test('GET /view-posts/:id returns a single post', async () => {
        const validId = data[0].id;

        const response = await request(app).get(`/view-posts/${validId}`);

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', validId);
    });


    test('GET /view-posts/:id returns 404 for invalid id', async () => {
        const response = await request(app).get('/view-posts/99999');

        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error');
    });

});
