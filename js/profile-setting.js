      document.addEventListener('DOMContentLoaded', function() {
            // Navigation menu functionality
            const navLinks = document.querySelectorAll('.nav-link');
            const formSections = document.querySelectorAll('.form-section');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Remove active class from all links
                    navLinks.forEach(item => item.classList.remove('active'));
                    
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // Get the target section
                    const targetId = this.getAttribute('href').substring(1);
                    const targetSection = document.getElementById(targetId);
                    
                    // Hide all sections
                    formSections.forEach(section => section.style.display = 'none');
                    
                    // Show target section
                    if (targetSection) {
                        targetSection.style.display = 'block';
                    }
                });
            });
            
            // Avatar upload preview
            const avatarUpload = document.getElementById('avatar-upload');
            const avatarPreview = document.querySelector('.avatar-preview');
            
            avatarUpload.addEventListener('change', function() {
                const file = this.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        avatarPreview.src = e.target.result;
                    }
                    reader.readAsDataURL(file);
                }
            });
            
            // Save changes button functionality
            const saveBtn = document.querySelector('.btn-primary');
            saveBtn.addEventListener('click', function() {
                this.textContent = 'Saving...';
                this.disabled = true;
                
                // Simulate saving process
                setTimeout(() => {
                    this.textContent = 'Saved Successfully!';
                    this.style.backgroundColor = '#38a169';
                    
                    setTimeout(() => {
                        this.textContent = 'Save Changes';
                        this.style.backgroundColor = '';
                        this.disabled = false;
                    }, 2000);
                }, 1500);
            });
        });