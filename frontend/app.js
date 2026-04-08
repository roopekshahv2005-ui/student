// API Base URL
const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submitBtn');
            const responseMessage = document.getElementById('responseMessage');
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending...';

            try {
                const response = await fetch(`${API_URL}/contact`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();
                
                if (result.success) {
                    responseMessage.style.color = 'green';
                    responseMessage.innerText = result.message;
                    contactForm.reset();
                } else {
                    responseMessage.style.color = 'red';
                    responseMessage.innerText = result.message;
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                responseMessage.style.color = 'red';
                responseMessage.innerText = 'Failed to send message. Please try again.';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Send Message';
            }
        });
    }

    // 2. Handle Login Form Submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const loginBtn = document.getElementById('loginBtn');
            const loginResponse = document.getElementById('loginResponse');
            
            const loginData = {
                username: document.getElementById('username').value,
                password: document.getElementById('password').value
            };

            loginBtn.disabled = true;
            loginBtn.innerText = 'Authenticating...';

            try {
                const response = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(loginData)
                });
                const result = await response.json();
                
                if (result.success) {
                    localStorage.setItem('isAdminLoggedIn', 'true');
                    window.location.href = 'admin.html';
                } else {
                    loginResponse.innerText = result.message;
                }
            } catch (error) {
                console.error('Login error:', error);
                loginResponse.innerText = 'An error occurred. Please try again.';
            } finally {
                loginBtn.disabled = false;
                loginBtn.innerText = 'Login';
            }
        });
    }

    // 3. Admin Page Logic
    const adminContent = document.getElementById('adminContent');
    const loginMessage = document.getElementById('loginMessage');
    if (adminContent && loginMessage) {
        const isLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
        
        if (isLoggedIn) {
            adminContent.style.display = 'block';
            loginMessage.style.display = 'none';
            loadContactData();
        } else {
            adminContent.style.display = 'none';
            loginMessage.style.display = 'block';
        }

        // Logout logic
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('isAdminLoggedIn');
                window.location.href = 'login.html';
            });
        }
    }

    // Helper: Load Contact Submissions from API
    async function loadContactData() {
        const contactList = document.getElementById('contactList');
        try {
            const response = await fetch(`${API_URL}/contact`);
            const data = await response.json();
            
            contactList.innerHTML = '';
            if (data.length === 0) {
                contactList.innerHTML = '<tr><td colspan="5" style="text-align: center;">No submissions found.</td></tr>';
            } else {
                data.forEach(item => {
                    const row = `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.name}</td>
                            <td>${item.email}</td>
                            <td>${item.message}</td>
                            <td>${item.date}</td>
                        </tr>
                    `;
                    contactList.innerHTML += row;
                });
            }
        } catch (error) {
            console.error('Error loading data:', error);
            contactList.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Error loading data.</td></tr>';
        }
    }
});
