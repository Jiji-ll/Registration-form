document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registrationForm");
  
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent actual form submission
  
      const isValid = validateForm();
  
      if (isValid) {
        alert("Form submitted successfully!");
        form.reset(); // Optional: clear the form
      }
    });
  
    function validateForm() {
      let valid = true;
  
      // Clear all previous errors
      document.querySelectorAll(".error").forEach(el => el.textContent = "");
  
      // Get input values
      const firstname = document.getElementById("firstname").value.trim();
      const lastname = document.getElementById("lastname").value.trim();
      const batch = document.getElementById("batch").value.trim();
      const technology = document.getElementById("Technology").value;
      const idnumber = document.getElementById("idnumber").value.trim();
      const contact = document.getElementById("contact").value.trim();
      const termsChecked = document.getElementById("terms").checked;
  
      // First Name
      if (firstname === "") {
        showError("firstnameError", "First name is required.");
        valid = false;
      }
  
      // Last Name
      if (lastname === "") {
        showError("lastnameError", "Last name is required.");
        valid = false;
      }
  
      // Batch
      if (batch === "") {
        showError("batchError", "Batch is required.");
        valid = false;
      }
  
      // Technology
      if (technology === "") {
        showError("technologyError", "Please select a technology.");
        valid = false;
      }
  
      // ID Number
      if (idnumber === "") {
        showError("idnumberError", "ID number is required.");
        valid = false;
      }
  
      // Contact Number
      if (!validateContact(contact)) {
        showError("contactError", "Enter a valid contact number (10–13 digits).");
        valid = false;
      }
  
      // Terms Checkbox
      if (!termsChecked) {
        showError("termsError", "You must agree to the terms and conditions.");
        valid = false;
      }
  
      return valid;
    }
  
    function showError(id, message) {
      const errorElement = document.getElementById(id);
      errorElement.textContent = message;
    }
  
    function validateContact(number) {
      const regex = /^[0-9]{10,13}$/;
      return regex.test(number);
    }
  });
  