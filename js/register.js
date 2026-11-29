document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const togglePassword = document.getElementById('togglePassword');
    const strengthBar = document.getElementById('strengthBar');
    const strengthLabel = document.getElementById('strengthLabel');
    
    // Password requirement elements
    const reqLength = document.getElementById('reqLength');
    const reqUpper = document.getElementById('reqUpper');
    const reqNumber = document.getElementById('reqNumber');
    const reqSpecial = document.getElementById('reqSpecial');
    
    // User type selection
    const userTypeStudent = document.getElementById('userTypeStudent');
    const userTypeMentor = document.getElementById('userTypeMentor');
    const mentorFields = document.getElementById('mentorFields');

    // Toggle mentor fields based on user type selection
    function toggleMentorFields() {
        if (userTypeMentor.checked) {
            mentorFields.style.display = 'block';
        } else {
            mentorFields.style.display = 'none';
        }
    }

    // Add event listeners for user type selection
    userTypeStudent.addEventListener('change', toggleMentorFields);
    userTypeMentor.addEventListener('change', toggleMentorFields);

    // Initialize mentor fields visibility
    toggleMentorFields();

    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            confirmPasswordInput.type = 'text';
            this.querySelector('i').classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            confirmPasswordInput.type = 'password';
            this.querySelector('i').classList.remove('fa-eye-slash');
        }
    });

    // Password strength indicator
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        updatePasswordStrengthIndicator(strength);
        validatePasswordRequirements(password);
    });

    function calculatePasswordStrength(password) {
        let strength = 0;
        
        // Length check
        if (password.length >= 8) strength += 25;
        if (password.length >= 12) strength += 15;
        
        // Complexity checks
        if (/[A-Z]/.test(password)) strength += 20;
        if (/[0-9]/.test(password)) strength += 20;
        if (/[^A-Za-z0-9]/.test(password)) strength += 20;
        
        return Math.min(strength, 100);
    }

    function updatePasswordStrengthIndicator(strength) {
        strengthBar.style.width = strength + '%';
        
        if (strength < 40) {
            strengthBar.style.backgroundColor = '#e74c3c'; // Error color
            strengthLabel.textContent = 'Weak';
            strengthLabel.style.color = '#e74c3c';
        } else if (strength < 70) {
            strengthBar.style.backgroundColor = '#f39c12'; // Warning color
            strengthLabel.textContent = 'Moderate';
            strengthLabel.style.color = '#f39c12';
        } else {
            strengthBar.style.backgroundColor = '#2ecc71'; // Success color
            strengthLabel.textContent = 'Strong';
            strengthLabel.style.color = '#2ecc71';
        }
    }

    function validatePasswordRequirements(password) {
        // Length
        if (password.length >= 8) {
            reqLength.classList.add('valid');
        } else {
            reqLength.classList.remove('valid');
        }
        
        // Uppercase
        if (/[A-Z]/.test(password)) {
            reqUpper.classList.add('valid');
        } else {
            reqUpper.classList.remove('valid');
        }
        
        // Number
        if (/[0-9]/.test(password)) {
            reqNumber.classList.add('valid');
        } else {
            reqNumber.classList.remove('valid');
        }
        
        // Special character
        if (/[^A-Za-z0-9]/.test(password)) {
            reqSpecial.classList.add('valid');
        } else {
            reqSpecial.classList.remove('valid');
        }
    }

    // Form validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset error messages
        const errorMessages = document.querySelectorAll('.error-message');
        for (let i = 0; i < errorMessages.length; i++) {
            errorMessages[i].style.display = 'none';
        }
        
        let isValid = true;
        
        // Validate first name
        const firstName = document.getElementById('firstName').value.trim();
        if (!firstName) {
            showError('firstNameError', 'First name is required');
            isValid = false;
        }
        
        // Validate last name
        const lastName = document.getElementById('lastName').value.trim();
        if (!lastName) {
            showError('lastNameError', 'Last name is required');
            isValid = false;
        }
        
        // Validate email
        const email = document.getElementById('email').value.trim();
        if (!email) {
            showError('emailError', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate institution
        const institution = document.getElementById('institution').value;
        if (!institution) {
            showError('institutionError', 'Please select your institution');
            isValid = false;
        }
        
        // Validate mentor-specific fields if mentor is selected
        if (userTypeMentor.checked) {
            const expertise = document.getElementById('expertise').value.trim();
            const experience = document.getElementById('experience').value;
            
            if (!expertise) {
                showError('expertiseError', 'Please specify your area of expertise');
                isValid = false;
            }
            
            if (!experience) {
                showError('experienceError', 'Please select your years of experience');
                isValid = false;
            }
        }
        
        // Validate password
        const password = passwordInput.value;
        if (!password) {
            showError('passwordError', 'Password is required');
            isValid = false;
        } else if (password.length < 8) {
            showError('passwordError', 'Password must be at least 8 characters');
            isValid = false;
        } else if (!isStrongPassword(password)) {
            showError('passwordError', 'Password does not meet requirements');
            isValid = false;
        }
        
        // Validate confirm password
        const confirmPassword = confirmPasswordInput.value;
        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            isValid = false;
        }
        
        // Validate terms
        if (!document.getElementById('terms').checked) {
            alert('You must agree to the Terms of Service and Privacy Policy');
            isValid = false;
        }
        
        if (isValid) {
            // Get user type
            const userType = document.querySelector('input[name="userType"]:checked').value;
            
            // Prepare form data
            const formData = {
                userType: userType,
                firstName: firstName,
                lastName: lastName,
                email: email,
                institution: institution,
                password: password
            };
            
            // Add mentor-specific data if applicable
            if (userType === 'mentor') {
                formData.expertise = document.getElementById('expertise').value.trim();
                formData.experience = document.getElementById('experience').value;
            }
            
            // Form is valid - submit to server
            console.log('Registration data:', formData);
            alert(`Registration successful as ${userType}!`);
            // form.submit();
        }
    });

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function isStrongPassword(password) {
        return password.length >= 8 && 
               /[A-Z]/.test(password) && 
               /[0-9]/.test(password) && 
               /[^A-Za-z0-9]/.test(password);
    }

    function showError(elementId, message) {
        const element = document.getElementById(elementId);
        element.textContent = message;
        element.style.display = 'block';
    }
});