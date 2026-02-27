const validateForm = () => {
    const fields = ['Fname', 'Lname', 'email', 'password', 'program'];
    const data = {};
    const errors = {};
    
    fields.forEach(field => {
        data[field] = document.getElementById(field).value.trim();
        const errorEl = document.getElementById(`${field}-error`);
        if (errorEl) errorEl.textContent = "";
    });

    let isValid = true;
    const setError = (field, msg) => {
        const errEl = document.getElementById(`${field}-error`);
        if (errEl) errEl.textContent = msg;
        isValid = false;
    };

    if (!data.Fname || /\d/.test(data.Fname)) setError('Fname', "โปรดกรอกชื่อจริง (ห้ามมีตัวเลข)");
    if (!data.Lname || /\d/.test(data.Lname)) setError('Lname', "โปรดกรอกนามสกุล (ห้ามมีตัวเลข)");
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) setError('email', "รูปแบบอีเมลไม่ถูกต้อง");
    
    if (data.password.length < 6) setError('password', "รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
    if (!data.program) setError('program', "กรุณาเลือกคณะ/สาขาวิชา");

    if (isValid) {
        alert("ยินดีด้วย! ส่งข้อมูลเรียบร้อยแล้ว");
        return true;
    }
    return false;
};

const resetErrors = () => {
    ['Fname', 'Lname', 'email', 'password', 'program'].forEach(field => {
        const errEl = document.getElementById(`${field}-error`);
        if (errEl) errEl.textContent = "";
    });
};