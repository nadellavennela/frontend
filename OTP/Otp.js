document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('.otp-input');
    const otpForm = document.getElementById('otpForm');
    const messageDiv = document.getElementById('otpMessage');

    const API_BASE_URL = 'http://localhost:8080/api/auth';

    let userEmail = '';
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('email')) {
        userEmail = urlParams.get('email');
    } else {
        messageDiv.textContent = "Email not provided. Please go back and try again.";
        messageDiv.style.color = 'red';
    }

    inputs[0].focus();
    inputs.forEach((input, idx) => {
        input.addEventListener('input', function () {
            if (this.value.length === 1 && idx < inputs.length - 1) {
                inputs[idx + 1].focus();
            }
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && this.value === '' && idx > 0) {
                inputs[idx - 1].focus();
            }
        });
    });

    otpForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        messageDiv.textContent = '';
        const code = Array.from(inputs).map(input => input.value).join('');

        try {
            const response = await fetch(`${API_BASE_URL}/verify-code`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: userEmail, code: code })
            });

            const data = await response.json();
            if (response.ok && data.valid) {
                messageDiv.textContent = "OTP verified successfully!";
                messageDiv.style.color = 'green';
                window.location.href = `../NewPassword/NewPassword.html?email=${encodeURIComponent(userEmail)}&code=${encodeURIComponent(code)}`;
            } else {
                messageDiv.textContent = "Invalid or expired OTP. Please try again.";
                messageDiv.style.color = 'red';
            }
        } catch (error) {
            console.error("Network or server error:", error);
            messageDiv.textContent = "Could not connect to the server. Please try again.";
            messageDiv.style.color = 'red';
        }
    });

    const resendLink = document.getElementById('resendOtp');
    if (resendLink) {
        resendLink.addEventListener('click', async function(e) {
            e.preventDefault();
            messageDiv.textContent = "Sending new OTP...";
            messageDiv.style.color = 'blue';

            try {
                const response = await fetch(`${API_BASE_URL}/forgot-password`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: userEmail })
                });

                if (response.ok) {
                    messageDiv.textContent = "A new OTP has been sent to your email.";
                    messageDiv.style.color = 'green';
                } else {
                    messageDiv.textContent = "Failed to resend OTP.";
                    messageDiv.style.color = 'red';
                }
            } catch (error) {
                messageDiv.textContent = "Network error while resending OTP.";
                messageDiv.style.color = 'red';
            }
        });
    }
});