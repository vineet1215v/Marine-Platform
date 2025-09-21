const request = require('supertest');
const { app } = require('../server');
const supabase = require('../supabaseClient');

describe('Backend API extended endpoints tests', () => {
  let token;
  let obisId, marineSpeciesId, ednaId;

  const testUser = {
    email: 'extendedtestuser@example.com',
    password: 'testpassword',
    role: 'researcher',
  };

  beforeAll(async () => {
    // Clean up test user if exists
    await supabase.from('users').delete().eq('email', testUser.email);
    // Register and login to get token
    await request(app).post('/api/register').send(testUser);
    const loginRes = await request(app).post('/api/login').send({
      email: testUser.email,
      password: testUser.password,
    });
    token = loginRes.body.token;
  });

  afterAll(async () => {
    // Clean up test user and test data
    await supabase.from('users').delete().eq('email', testUser.email);
    if (obisId) await supabase.from('obis').delete().eq('id', obisId);
    if (marineSpeciesId) await supabase.from('marine_species').delete().eq('id', marineSpeciesId);
    if (ednaId) await supabase.from('edna').delete().eq('id', ednaId);
  });

  // Tests for obis table
  test('Create, read, update, delete obis data', async () => {
    // Create
    const createRes = await request(app)
      .post('/api/obis')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Obis Data' });
    expect(createRes.statusCode).toBe(201);
    obisId = createRes.body[0].id;

    // Read
    const readRes = await request(app)
      .get('/api/obis')
      .set('Authorization', `Bearer ${token}`);
    expect(readRes.statusCode).toBe(200);
    expect(Array.isArray(readRes.body)).toBe(true);

    // Update
    const updateRes = await request(app)
      .put(`/api/obis/${obisId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Obis Data' });
    expect(updateRes.statusCode).toBe(200);

    // Delete
    const deleteRes = await request(app)
      .delete(`/api/obis/${obisId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.statusCode).toBe(200);
  });

  // Tests for marine_species table
  test('Create, read, update, delete marine_species data', async () => {
    // Create
    const createRes = await request(app)
      .post('/api/marine_species')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Marine Species' });
    expect(createRes.statusCode).toBe(201);
    marineSpeciesId = createRes.body[0].id;

    // Read
    const readRes = await request(app)
      .get('/api/marine_species')
      .set('Authorization', `Bearer ${token}`);
    expect(readRes.statusCode).toBe(200);
    expect(Array.isArray(readRes.body)).toBe(true);

    // Update
    const updateRes = await request(app)
      .put(`/api/marine_species/${marineSpeciesId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Marine Species' });
    expect(updateRes.statusCode).toBe(200);

    // Delete
    const deleteRes = await request(app)
      .delete(`/api/marine_species/${marineSpeciesId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.statusCode).toBe(200);
  });

  // Tests for edna table
  test('Create, read, update, delete edna data', async () => {
    // Create
    const createRes = await request(app)
      .post('/api/edna')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Test Edna Data' });
    expect(createRes.statusCode).toBe(201);
    ednaId = createRes.body[0].id;

    // Read
    const readRes = await request(app)
      .get('/api/edna')
      .set('Authorization', `Bearer ${token}`);
    expect(readRes.statusCode).toBe(200);
    expect(Array.isArray(readRes.body)).toBe(true);

    // Update
    const updateRes = await request(app)
      .put(`/api/edna/${ednaId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Edna Data' });
    expect(updateRes.statusCode).toBe(200);

    // Delete
    const deleteRes = await request(app)
      .delete(`/api/edna/${ednaId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.statusCode).toBe(200);
  });
});
