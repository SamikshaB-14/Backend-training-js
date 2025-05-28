const request = require('supertest'); // supertest is used to simulate http requests to the express app,
// it allows testing endpoints without starting the server.
const app = require('./app');

describe('API Tests', () => {
  test('GET /api/hello returns hello message', async () => { // supertest sends a GET request to the /api/hello endpoint and check the endpoint
    const res = await request(app).get('/api/hello');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, World!' });
  });

// Another Jest test case using Supertest to simulate a POST request with a JSON body.
  test('POST /api/user with valid name', async () => {
    const res = await request(app)
      .post('/api/user')
      .send({ name: 'Alia' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ id: 1, name: 'Alia' });
  });

// Testing an error case: missing `name` in the request body.
// Jest ensures the app responds correctly with a 400 and error message.
  test('POST /api/user without name returns error', async () => {
    const res = await request(app).post('/api/user').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Name is required');
  });
});
