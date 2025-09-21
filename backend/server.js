const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const supabase = require('./supabaseClient');
const { generateToken, authenticateToken } = require('./auth');
const bcrypt = require('bcrypt');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Health check
app.get('/', (req, res) => {
  res.send('Backend server is running');
});

// Register new user
app.post('/api/register', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Email, password and role are required' });
  }
  try {
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }
    if (fetchError && fetchError.code !== 'PGRST116') {
      // PGRST116 means no rows found, which is okay here
      return res.status(500).json({ message: 'Error checking user existence', error: fetchError });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([{ email, password: hashedPassword, role }])
      .single();

    if (insertError) {
      return res.status(500).json({ message: 'Error creating user', error: insertError });
    }

    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Login user and return token
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(user);
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Logout (client-side token discard)
app.post('/api/logout', authenticateToken, (req, res) => {
  // Since token is stateless, logout is handled client-side by discarding token
  res.json({ message: 'Logout successful' });
});

// RESTful API endpoints for obis table
app.get('/api/obis', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('obis').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching obis data', error });
  }
});

app.post('/api/obis', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('obis').insert([req.body]);
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error creating obis data', error });
  }
});

app.put('/api/obis/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('obis').update(req.body).eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error updating obis data', error });
  }
});

app.delete('/api/obis/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('obis').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Deleted successfully', data });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting obis data', error });
  }
});

// RESTful API endpoints for marine_species table
app.get('/api/marine_species', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('marine_species').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching marine_species data', error });
  }
});

app.post('/api/marine_species', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('marine_species').insert([req.body]);
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error creating marine_species data', error });
  }
});

app.put('/api/marine_species/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('marine_species').update(req.body).eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error updating marine_species data', error });
  }
});

app.delete('/api/marine_species/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('marine_species').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Deleted successfully', data });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting marine_species data', error });
  }
});

// RESTful API endpoints for edna table
app.get('/api/edna', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('edna').select('*');
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching edna data', error });
  }
});

app.post('/api/edna', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase.from('edna').insert([req.body]);
    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error creating edna data', error });
  }
});

app.put('/api/edna/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('edna').update(req.body).eq('id', id);
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error updating edna data', error });
  }
});

app.delete('/api/edna/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase.from('edna').delete().eq('id', id);
    if (error) throw error;
    res.json({ message: 'Deleted successfully', data });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting edna data', error });
  }
});

// Dashboard data endpoints
app.get('/api/dashboard/researcher', authenticateToken, async (req, res) => {
  try {
    // Example: fetch some summary data for researcher dashboard
    const { data: obisData, error: obisError } = await supabase.from('obis').select('*').limit(10);
    if (obisError) throw obisError;

    const { data: marineSpeciesData, error: marineError } = await supabase.from('marine_species').select('*').limit(10);
    if (marineError) throw marineError;

    res.json({ obisData, marineSpeciesData });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching researcher dashboard data', error });
  }
});

app.get('/api/dashboard/policymaker', authenticateToken, async (req, res) => {
  try {
    // Example: fetch some summary data for policymaker dashboard
    const { data: ednaData, error: ednaError } = await supabase.from('edna').select('*').limit(10);
    if (ednaError) throw ednaError;

    res.json({ ednaData });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching policymaker dashboard data', error });
  }
});

app.get('/api/dashboard/conservationist', authenticateToken, async (req, res) => {
  try {
    // Example: fetch some summary data for conservationist dashboard
    const { data: obisData, error: obisError } = await supabase.from('obis').select('*').limit(10);
    if (obisError) throw obisError;

    const { data: ednaData, error: ednaError } = await supabase.from('edna').select('*').limit(10);
    if (ednaError) throw ednaError;

    res.json({ obisData, ednaData });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conservationist dashboard data', error });
  }
});

// Additional endpoints for other frontend components can be added here

app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});
