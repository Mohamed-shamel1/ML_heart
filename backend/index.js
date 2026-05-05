import express from 'express';
import cors from 'cors';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

// Handling __dirname in ES6 Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/api/predict', (req, res) => {
    const inputData = req.body;
    
    const pythonScript = path.join(__dirname, '../ml/predict.py');
    
    const inputString = JSON.stringify(inputData);
    
    const pythonProcess = spawn('python', [pythonScript, inputString]);

    let result = '';
    let error = '';

    pythonProcess.stdout.on('data', (data) => {
        result += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        error += data.toString();
    });

    pythonProcess.on('close', (code) => {
        if (code !== 0) {
            console.error(`Python error: ${error}`);
            return res.status(500).json({ error: error || 'Python script failed' });
        }
        try {
            const jsonResult = JSON.parse(result);
            res.json(jsonResult);
        } catch (e) {
            console.error(`Parse error: ${e.message}. Raw output: ${result}`);
            res.status(500).json({ error: 'Failed to parse prediction result' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
