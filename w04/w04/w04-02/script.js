const form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fName = document.getElementById("Fname").value.trim();
    const lName = document.getElementById("Lname").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value.trim();
    const program = document.getElementById("program").value;

    let isValid = true;

    // เคลียร์ข้อความ error ก่อนตรวจสอบ
    document.getElementById("Fname-error").textContent = "";
    document.getElementById("Lname-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("password-error").textContent = "";
    document.getElementById("program-error").textContent = "";

    // Regular Expressions
    const nameRegex = /^[A-Za-z]{1,30}$/; 
    const emailRegex = /^([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]){6,}$/;

    // ตรวจสอบ FirstName
    if (!nameRegex.test(fName)) {
        document.getElementById("Fname-error").textContent =
            "First name must be 1-30 letters.";
        isValid = false;
    }

    // ตรวจสอบ LastName
    if (!nameRegex.test(lName)) {
        document.getElementById("Lname-error").textContent =
            "Last name must be 1-30 letters.";
        isValid = false;
    }

    // ตรวจสอบ Email
    if (!emailRegex.test(email)) {
        document.getElementById("email-error").textContent =
            "Invalid email address.";
        isValid = false;
    }

    // ตรวจสอบ Password
    if (!passRegex.test(pass)) {
        document.getElementById("password-error").textContent =
            "Password must have 6+ chars, 1 uppercase, 1 number, 1 special char.";
        isValid = false;
    }

    // ตรวจสอบ Program
    if (program === "") {
        document.getElementById("program-error").textContent =
            "Please select your program.";
        isValid = false;
    }

    // ถ้าผ่านทั้งหมด
    if (isValid) {
        alert("Form submitted successfully!");
    }
});

// เคลียร์ error เมื่อ reset
form.addEventListener("reset", function () {
    document.getElementById("Fname-error").textContent = "";
    document.getElementById("Lname-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("password-error").textContent = "";
    document.getElementById("program-error").textContent = "";
});