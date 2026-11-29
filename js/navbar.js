// navbar.js - Fixed dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const profileTrigger = document.getElementById('profileTrigger');
    const userProfile = document.querySelector('.user-profile');
    
    if (profileTrigger && userProfile) {
        // Toggle dropdown on profile click
        profileTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            userProfile.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userProfile.contains(e.target)) {
                userProfile.classList.remove('active');
            }
        });

        // Prevent dropdown from closing when clicking inside it
        const dropdownMenu = document.getElementById('profileDropdown');
        if (dropdownMenu) {
            dropdownMenu.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    }
});
