// navbar.js - Enhanced version
document.addEventListener('DOMContentLoaded', function() {
    const profileTrigger = document.getElementById('profileTrigger');
    const profileDropdown = document.getElementById('profileDropdown');
    
    if (profileTrigger && profileDropdown) {
        console.log('Profile elements found');
        
        // Toggle dropdown on profile click
        profileTrigger.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Profile clicked');
            
            profileDropdown.classList.toggle('show');
            profileTrigger.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('show');
                profileTrigger.classList.remove('active');
            }
        });

        // Prevent dropdown from closing when clicking inside it
        profileDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
        
    } else {
        console.log('Profile elements not found:', {profileTrigger, profileDropdown});
    }
    
    // Mobile menu toggle functionality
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
});