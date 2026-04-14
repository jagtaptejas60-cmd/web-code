document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const status = document.getElementById('status');
    
    // Get form data
    const userData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value, // In a real app, never send passwords in plain text or display them
        timestamp: new Date().toISOString()
    };
    
    // UI state: Loading
    submitBtn.disabled = true;
    submitBtn.innerText = 'Registering...';
    status.innerText = 'Processing your registration...';
    status.className = '';

    try {
        // AJAX POST method using Fetch API
        // We use JSONPlaceholder as a mock endpoint
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(userData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (response.ok) {
            const result = await response.json();
            console.log('AJAX Success:', result);

            // Push to Local Storage
            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            users.push(userData);
            localStorage.setItem('registeredUsers', JSON.stringify(users));

            // Success state
            status.innerText = 'Registration successful! Redirecting...';
            status.className = 'success';
            
            // Wait a moment so the user sees the success message
            setTimeout(() => {
                window.location.href = 'list.html';
            }, 1500);
        } else {
            throw new Error('Server responded with an error');
        }
    } catch (error) {
        console.error('AJAX Error:', error);
        status.innerText = 'Error: Could not complete registration.';
        status.className = 'error';
        submitBtn.disabled = false;
        submitBtn.innerText = 'Register Now';
    }
});
