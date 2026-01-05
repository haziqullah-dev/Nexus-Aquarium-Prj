document.addEventListener("DOMContentLoaded", function() {
    
    const nameInput = document.querySelector('input[placeholder="Enter your full name..."]');

    if (nameInput) {
        nameInput.addEventListener('keypress', function(e) {
            // Agar dabayi gayi key 0 se 9 ke beech koi number hai
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault(); // Us number ko type hone se rok do
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", function() {
    
    // Sirf Booking Name wale box ko pakra hai
    const bName = document.getElementById('bookingName');
    
    if (bName) {
        bName.addEventListener('keypress', function(e) {
            // Agar key 0 se 9 ke beech hai to type mat hone do
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault();
            }
        });
    }
    
});