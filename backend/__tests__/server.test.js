const request = require('supertest');
const { app } = require('../server');
const supabase = require('../supabaseClient');

describe('Backend API critical-path tests', () => {
  let testUser = {
    email: 'testuser@example.com',
    password: 'testpassword',
    role: 'researcher',
  };

  let token;

  beforeAll(async () => {
    // Clean up test user if exists
    await supabase.from('users').delete().eq('email', testUser.email);
  });

  afterAll(async () => {
    // Clean up test user after tests
    await supabase.from('users').delete().eq('email', testUser.email);
  });

  test('Register new user', async () => {
    const res = await request(app)
      .post('/api/register')
      .send(testUser);
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User registered successfully');
  });

  test('Login user and receive token', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: testUser.email, password: testUser.password });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  test('Access protected data route with token', async () => {
    const res = await request(app)
      .get('/api/data')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  test('Create data with protected route', async () => {
    const res = await request(app)
      .post('/api/data')
      .set('Authorization', `Bearer ${token}`)
      .send({ example: 'test data' });
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('Data created successfully');
  });
});
