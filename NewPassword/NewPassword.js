document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('newPasswordForm');
    const newPasswordInput = document.getElementById('newPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const messageDiv = document.getElementById('passwordMessage');
    const reqLength = document.getElementById('req-length');
    const reqUpper = document.getElementById('req-upper');
    const reqLower = document.getElementById('req-lower');
    const reqDigit = document.getElementById('req-digit');
    const reqSpecial = document.getElementById('req-special');

    const API_BASE_URL = 'http://localhost:8080/api/auth';
    let userEmail = '';
    let userCode = '';

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('email') && urlParams.has('code')) {
        userEmail = urlParams.get('email');
        userCode = urlParams.get('code');
    } else {
        messageDiv.textContent = "Invalid request. Please restart the password reset flow.";
        messageDiv.style.color = 'red';
        return;
    }

    function checkRequirements(pw) {
        reqLength.className = pw.length >= 6 ? 'text-success' : 'text-danger';
        reqUpper.className = /[A-Z]/.test(pw) ? 'text-success' : 'text-danger';
        reqLower.className = /[a-z]/.test(pw) ? 'text-success' : 'text-danger';
        reqDigit.className = /\d/.test(pw) ? 'text-success' : 'text-danger';
        reqSpecial.className = /[\W_]/.test(pw) ? 'text-success' : 'text-danger';
    }

    function isStrongPassword(pw) {
        return (
            pw.length >= 6 &&
            /[A-Z]/.test(pw) &&
            /[a-z]/.test(pw) &&
            /\d/.test(pw) &&
            /[\W_]/.test(pw)
        );
    }

    newPasswordInput.addEventListener('input', function () {
        checkRequirements(newPasswordInput.value);
        messageDiv.textContent = "";
    });

    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();
            messageDiv.textContent = "";

            const newPassword = newPasswordInput.value;
            const confirmPassword = confirmPasswordInput.value;

            if (!isStrongPassword(newPassword)) {
                messageDiv.textContent = "Password does not meet all requirements.";
                messageDiv.style.color = "red";
                return;
            }
            if (newPassword !== confirmPassword) {
                messageDiv.textContent = "Passwords do not match.";
                messageDiv.style.color = "red";
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}/reset-password`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: userEmail, code: userCode, newPassword: newPassword })
                });

                if (response.ok) {
                    messageDiv.textContent = "Password has been reset successfully!";
                    messageDiv.style.color = "green";
                    form.reset();
                    // Optionally, redirect to a login page
                    // window.location.href = "/login.html";
                } else {
                    const errorData = await response.text();
                    messageDiv.textContent = errorData || "An error occurred during password reset.";
                    messageDiv.style.color = "red";
                }
            } catch (error) {
                console.error("Network or server error:", error);
                messageDiv.textContent = "Could not connect to the server. Please try again.";
                messageDiv.style.color = "red";
            }
        });
    }

    document.querySelectorAll('.password-toggle').forEach(function (eye) {
      eye.addEventListener('click', function () {
        const input = document.querySelector(this.getAttribute('toggle'));
        if (input.type === "password") {
          input.type = "text";
          this.classList.remove('fa-eye');
          this.classList.add('fa-eye-slash');
        } else {
          input.type = "password";
          this.classList.remove('fa-eye-slash');
          this.classList.add('fa-eye');
        }
      });
    });
});