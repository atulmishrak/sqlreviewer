document.addEventListener('DOMContentLoaded', () => {
    const sqlInput = document.getElementById('sql-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultsContainer = document.getElementById('results-container');
    const resultsDiv = document.getElementById('results');

    analyzeBtn.addEventListener('click', async () => {
        const sql = sqlInput.value;
        if (!sql.trim()) {
            alert('Please enter some SQL code to analyze.');
            return;
        }

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ sql }),
            });

            if (!response.ok) {
                throw new Error('Analysis request failed.');
            }

            const data = await response.json();
            displayResults(data.issues);

        } catch (error) {
            console.error('Error:', error);
            resultsDiv.innerHTML = '<p>An error occurred during analysis. Please check the console for details.</p>';
            resultsContainer.classList.remove('hidden');
        }
    });

    function displayResults(issues) {
        resultsDiv.innerHTML = ''; // Clear previous results

        if (issues.length === 0) {
            resultsDiv.innerHTML = '<p>No issues found. Looks good!</p>';
        } else {
            issues.forEach(issue => {
                const issueDiv = document.createElement('div');
                issueDiv.className = `issue issue-${issue.severity}`;
                
                const issueContent = `
                    <p><span class="severity">${issue.severity}:</span>${issue.message}</p>
                `;
                
                issueDiv.innerHTML = issueContent;
                resultsDiv.appendChild(issueDiv);
            });
        }

        resultsContainer.classList.remove('hidden');
    }
});
