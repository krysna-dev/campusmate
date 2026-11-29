// Profile dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const profileTrigger = document.getElementById('profileTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    const userProfile = document.querySelector('.user-profile');
    
    if (profileTrigger && profileDropdown) {
        // Toggle dropdown on profile click
        profileTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            userProfile.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
                userProfile.classList.remove('active');
            }
        });

        // Prevent dropdown from closing when clicking inside it
        profileDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Mobile menu functionality
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (mobileMenuToggle && mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            const menuOpen = mobileMenuToggle.checked;
            mobileMenuToggle.checked = !menuOpen;
            
            // Toggle menu icon
            const barsIcon = this.querySelector('.fa-bars');
            const timesIcon = this.querySelector('.fa-times');
            
            if (mobileMenuToggle.checked) {
                barsIcon.style.display = 'none';
                timesIcon.style.display = 'block';
            } else {
                barsIcon.style.display = 'block';
                timesIcon.style.display = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.checked = false;
            const barsIcon = document.querySelector('.mobile-menu-btn .fa-bars');
            const timesIcon = document.querySelector('.mobile-menu-btn .fa-times');
            
            barsIcon.style.display = 'block';
            timesIcon.style.display = 'none';
        });
    });
});