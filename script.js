const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const submitBtn = document.getElementById("submitBtn");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    let nameTouched = false;
    let emailTouched = false;
    let passwordTouched = false;

    function validateForm() {
      let valid = true;

      if (nameTouched) {
        if (nameInput.value.trim() === "") {
          nameInput.classList.add("error-input");
          nameError.textContent = "Name is required";
          valid = false;
        } else {
          nameInput.classList.remove("error-input");
          nameError.textContent = "";
        }
      }

      if (emailTouched) {
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(emailInput.value)) {
          emailInput.classList.add("error-input");
          emailError.textContent = "Email is not a valid email";
          valid = false;
        } else {
          emailInput.classList.remove("error-input");
          emailError.textContent = "";
        }
      }

      if (passwordTouched) {
        if (passwordInput.value.length < 6) {
          passwordInput.classList.add("error-input");
          passwordError.textContent = "Password must be at least 6 characters";
          valid = false;
        } else {
          passwordInput.classList.remove("error-input");
          passwordError.textContent = "";
        }
      }

      submitBtn.disabled = !valid;
    }

    nameInput.addEventListener("input", () => {
      nameTouched = true;
      validateForm();
    });

    emailInput.addEventListener("input", () => {
      emailTouched = true;
      validateForm();
    });

    passwordInput.addEventListener("input", () => {
      passwordTouched = true;
      validateForm();
    });

    document.getElementById("form").addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Form submitted successfully!");
    });