document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const emailInput = document.getElementById('email');
    
    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.querySelector('i').classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            this.querySelector('i').classList.remove('fa-eye-slash');
        }
    });
    
    // Form validation
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Hide all error messages
        const errorMessages = document.querySelectorAll('.error-message');
        for (let i = 0; i < errorMessages.length; i++) {
            errorMessages[i].style.display = 'none';
        }
        
        let isValid = true;
        
        // Validate email/username
        if (emailInput.value.trim() === '') {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        }
        
        // Validate password
        if (passwordInput.value === '') {
            document.getElementById('password-error').textContent = 'Please enter your password';
            document.getElementById('password-error').style.display = 'block';
            isValid = false;
        } else if (passwordInput.value.length < 8) {
            document.getElementById('password-error').textContent = 'Password must be at least 8 characters';
            document.getElementById('password-error').style.display = 'block';
            isValid = false;
        }
        
        if (isValid) {
            // Get user type
            const userType = document.querySelector('input[name="loginType"]:checked').value;
            
            // Prepare login data
            const loginData = {
                userType: userType,
                email: emailInput.value.trim(),
                password: passwordInput.value,
                remember: document.getElementById('remember').checked
            };
            
            // Show success message based on user type
            const userTypeText = userType === 'student' ? 'Student' : 'Mentor';
            alert(`Login successful as ${userTypeText}! Redirecting to dashboard...`);
            
            // Simulate redirect
            setTimeout(function() {
                if (userType === 'student') {
                    window.location.href = '/index.html';
                } else {
                    window.location.href = '/campusmate mentor basic/project/index.html';
                }
            }, 1000);
        }
    });
    
    // Add focus styles
    const formControls = document.querySelectorAll('.form-control');
    for (let i = 0; i < formControls.length; i++) {
        formControls[i].addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        formControls[i].addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    }
});