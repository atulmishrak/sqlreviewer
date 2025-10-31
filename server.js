const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static('public'));
app.use(express.json());

// API endpoint for analyzing SQL
app.post('/api/analyze', (req, res) => {
    const sql = req.body.sql;
    if (!sql) {
        return res.status(400).json({ error: 'SQL code is required.' });
    }

    const issues = analyzeSql(sql);
    res.json({ issues });
});

// Simple SQL analysis function (to be expanded)
function analyzeSql(sql) {
    const issues = [];

    // Rule 1: Check for 'SELECT *'
    if (/SELECT\s+\*\s+FROM/i.test(sql)) {
        issues.push({
            line: -1, // Line number detection can be added later
            severity: 'Warning',
            message: 'Avoid using `SELECT *`. Specify the columns you need.'
        });
    }

    // Rule 2: Check for missing TRY...CATCH block
    if (!/BEGIN\s+TRY/i.test(sql) || !/END\s+CATCH/i.test(sql)) {
        issues.push({
            line: -1,
            severity: 'Information',
            message: 'Consider using a `TRY...CATCH` block for error handling.'
        });
    }
    
    // Rule 3: Check for 'NOLOCK' hint
    if (/WITH\s*\(NOLOCK\)/i.test(sql)) {
        issues.push({
            line: -1,
            severity: 'Warning',
            message: 'The `NOLOCK` hint was found. Ensure this is the intended behavior as it can lead to dirty reads.'
        });
    }

    return issues;
}

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
