const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { createClient } = require('@supabase/supabase-js');

const app = express();



app.use(cors());
app.use(bodyParser.json());


const SUPABASE_URL = "https://csbijdpzxmormelrskqn.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNzYmlqZHB6eG1vcm1lbHJza3FuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNjc2MDYsImV4cCI6MjA3MDY0MzYwNn0.k-DrYXIJVb1QK1qsdGDbmOfuTE32Orj_xMpyiqdyBkk";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);


app.get('/destinations', async (req, res) => {
    const { data, error } = await supabase
        .from('destinations')
        .select('*');
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});


app.get('/hotels', async (req, res) => {
    const { data, error } = await supabase
        .from('hotels')
        .select('*');
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});


app.get('/events', async (req, res) => {
    const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('date', { ascending: true });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

app.post('/bookings', async (req, res) => {
    const booking = req.body;
    const { data, error } = await supabase
        .from('bookings')
        .insert([booking])
        .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Booking stored successfully', data });
});


app.post('/event-registrations', async (req, res) => {
    const registration = req.body;
    const { data, error } = await supabase
        .from('event_registrations')
        .insert([registration])
        .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: 'Event registration stored successfully', data });
});

app.listen(3000, () => {
    console.log(` Server running`);
});
