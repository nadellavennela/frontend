

document.addEventListener('DOMContentLoaded', () => {
    // Get references to the input fields and form
    const emailInput = document.getElementById('studentEmail');
    const phoneInput = document.getElementById('studentPhone');
    const passwordInput = document.getElementById('studentPassword');
    const firstNameInput = document.getElementById('studentFirstName');
    const lastNameInput = document.getElementById('studentLastName');
    const addressInput = document.getElementById('studentAddress');
    const courseInput = document.getElementById('studentCourse');
    const registrationForm = document.getElementById('registrationForm');

    /**
     * Displays a validation error message next to the input field.
     * @param {HTMLElement} inputElement The input field that has an error.
     * @param {string} message The error message to display.
     */
    function showValidationError(inputElement, message) {
        let errorElement = inputElement.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('text-danger')) {
            errorElement = document.createElement('small');
            errorElement.classList.add('text-danger', 'form-text');
            inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
        }
        errorElement.textContent = message;
        inputElement.classList.add('is-invalid');
        inputElement.classList.remove('is-valid');
    }

    /**
     * Clears any validation error message and styling for an input field.
     * @param {HTMLElement} inputElement The input field to clear errors for.
     */
    function clearValidationError(inputElement) {
        let errorElement = inputElement.nextElementSibling;
        if (errorElement && errorElement.classList.contains('text-danger')) {
            errorElement.textContent = '';
        }
        inputElement.classList.remove('is-invalid');
    }

    /**
     * Sets an input field as valid (green border).
     * @param {HTMLElement} inputElement The input field to mark as valid.
     */
    function setValid(inputElement) {
        clearValidationError(inputElement);
        inputElement.classList.add('is-valid');
    }

    /**
     * Validates an email address format.
     * @param {string} email The email string to validate.
     * @returns {boolean} True if valid, false otherwise.
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validates a phone number format (exactly 10 digits).
     * @param {string} phone The phone number string to validate.
     * @returns {boolean} True if valid, false otherwise.
     */
    function isValidPhoneNumber(phone) {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    }

    /**
     * Validates password strength with multiple criteria.
     * @param {string} password The password string to validate.
     * @returns {string|null} Combined error message if invalid, null if valid.
     */
    function validatePasswordStrength(password) {
        const errors = [];
        if (!/^[A-Z]/.test(password)) {
            errors.push('start with a capital letter');
        }
        if (password.length < 6) {
            errors.push('be at least 6 characters long');
        }
        if (!/[a-z]/.test(password)) {
            errors.push('contain at least one lowercase letter');
        }
        if (!/[0-9]/.test(password)) {
            errors.push('contain at least one number');
        }
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/.test(password)) {
            errors.push('contain at least one special character');
        }
        return errors.length > 0 ? 'Password must: ' + errors.join(', ') + '.' : null;
    }

    // Real-time validation for all fields
    firstNameInput.addEventListener('input', () => {
        if (!firstNameInput.value.trim()) {
            showValidationError(firstNameInput, 'First name is required');
        } else {
            setValid(firstNameInput);
        }
    });

    lastNameInput.addEventListener('input', () => {
        if (!lastNameInput.value.trim()) {
            showValidationError(lastNameInput, 'Last name is required');
        } else {
            setValid(lastNameInput);
        }
    });

    addressInput.addEventListener('input', () => {
        if (!addressInput.value.trim()) {
            showValidationError(addressInput, 'Address is required');
        } else {
            setValid(addressInput);
        }
    });

    phoneInput.addEventListener('input', () => {
        if (!phoneInput.value.trim()) {
            showValidationError(phoneInput, 'Phone number is required');
        } else if (!isValidPhoneNumber(phoneInput.value)) {
            showValidationError(phoneInput, 'Phone number must be exactly 10 digits');
        } else {
            setValid(phoneInput);
        }
    });

    emailInput.addEventListener('input', () => {
        if (!emailInput.value.trim()) {
            showValidationError(emailInput, 'Email is required');
        } else if (!isValidEmail(emailInput.value)) {
            showValidationError(emailInput, 'Invalid email format');
        } else {
            setValid(emailInput);
        }
    });

    passwordInput.addEventListener('input', () => {
        const passwordError = validatePasswordStrength(passwordInput.value);
        if (!passwordInput.value) {
            showValidationError(passwordInput, 'Password is required');
        } else if (passwordError) {
            showValidationError(passwordInput, passwordError);
        } else {
            setValid(passwordInput);
        }
    });

    courseInput.addEventListener('change', () => {
        if (!courseInput.value) {
            showValidationError(courseInput, 'Please select a course');
        } else {
            setValid(courseInput);
        }
    });

    // Form submission handler
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (validateForm()) {
            const formData = {
                firstName: firstNameInput.value.trim(),
                lastName: lastNameInput.value.trim(),
                address: addressInput.value.trim(),
                phone: phoneInput.value.trim(),
                email: emailInput.value.trim(),
                password: passwordInput.value,
                course: courseInput.value
            };

            try {
                const response = await fetch('http://localhost:8080/api/student/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    alert(result.status); // Show success message
                    registrationForm.reset(); // Clear form
                    [firstNameInput, lastNameInput, addressInput, phoneInput, emailInput, passwordInput, courseInput].forEach(input => {
                        input.classList.remove('is-valid');
                    });
                } else {
                    alert(result.status); // Show error message
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('An error occurred while submitting the form. Please try again.');
            }
        } else {
            // Scroll to the first invalid field
            document.querySelector('.is-invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    /**
     * Validates the entire form and returns true if valid.
     * @returns {boolean} True if form is valid, false otherwise.
     */
    function validateForm() {
        let isValid = true;

        // Validate First Name
        if (!firstNameInput.value.trim()) {
            showValidationError(firstNameInput, 'First name is required');
            isValid = false;
        } else {
            setValid(firstNameInput);
        }

        // Validate Last Name
        if (!lastNameInput.value.trim()) {
            showValidationError(lastNameInput, 'Last name is required');
            isValid = false;
        } else {
            setValid(lastNameInput);
        }

        // Validate Address
        if (!addressInput.value.trim()) {
            showValidationError(addressInput, 'Address is required');
            isValid = false;
        } else {
            setValid(addressInput);
        }

        // Validate Phone
        if (!phoneInput.value.trim()) {
            showValidationError(phoneInput, 'Phone number is required');
            isValid = false;
        } else if (!isValidPhoneNumber(phoneInput.value)) {
            showValidationError(phoneInput, 'Phone number must be exactly 10 digits');
            isValid = false;
        } else {
            setValid(phoneInput);
        }

        // Validate Email
        if (!emailInput.value.trim()) {
            showValidationError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showValidationError(emailInput, 'Invalid email format');
            isValid = false;
        } else {
            setValid(emailInput);
        }

        // Validate Password
        const passwordError = validatePasswordStrength(passwordInput.value);
        if (!passwordInput.value) {
            showValidationError(passwordInput, 'Password is required');
            isValid = false;
        } else if (passwordError) {
            showValidationError(passwordInput, passwordError);
            isValid = false;
        } else {
            setValid(passwordInput);
        }

        // Validate Course
        if (!courseInput.value) {
            showValidationError(courseInput, 'Please select a course');
            isValid = false;
        } else {
            setValid(courseInput);
        }

        return isValid;
    }
});