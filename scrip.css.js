// Function to preview the selected image
function previewFile() {
    const preview = document.getElementById('preview-image');
    const file = document.getElementById('profile-pic').files[0];
    const reader = new FileReader();

    if (file) {
        reader.readAsDataURL(file);
        reader.onloadend = function () {
            preview.src = reader.result;
        }
    } else {
        // Fallback to the placeholder image if the user cancels selection
        preview.src = 'https://via.placeholder.com/110/f1f1f1?text=Avatar'; 
    }
}

// Functionality to toggle between Sign Up and Login forms
document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const toggleLogin = document.getElementById('toggle-login');
    const toggleSignup = document.getElementById('toggle-signup');

    // Toggle to Login form
    if (toggleLogin) {
        toggleLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupForm.style.display = 'none';
            loginForm.style.display = 'block';
            loginForm.querySelector('h2').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Toggle back to Sign Up form
    if (toggleSignup) {
        toggleSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.display = 'none';
            signupForm.style.display = 'block';
            signupForm.querySelector('h2').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Placeholder for form submission handling
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Sign Up form submitted! Data needs to be sent to a server.');
        // **TODO:** Add your actual fetch() or XMLHttpRequest code here.
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Login form submitted! Data needs to be authenticated by a server.');
        // **TODO:** Add your actual fetch() or XMLHttpRequest code here.
    });

});