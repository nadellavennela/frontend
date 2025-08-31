document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('forgotPasswordRequestForm');
    const emailInput = document.getElementById('forgotEmail');

    const API_BASE_URL = 'http://localhost:8080/api/auth';

    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            const email = emailInput.value.trim();
    
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}/forgot-password`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email })
                });

                if (response.ok) {
                    alert("If this email is registered, a reset code has been sent.");
                    window.location.href = `../OTP/Otp.html?email=${encodeURIComponent(email)}`;
                } else {
                    const errorData = await response.text();
                    alert(errorData || "An error occurred. Please try again.");
                }
            } catch (error) {
                console.error("Network or server error:", error);
                alert("Could not connect to the server. Please ensure the backend is running.");
            }
        });
    }
});