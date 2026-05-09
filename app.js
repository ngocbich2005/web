// ----------------------------------------------------
// 1. MÁY TÍNH HÓA ĐƠN 
// ----------------------------------------------------
function calculateBill() {
    // Truy xuất phần tử DOM
    let strNum1 = document.getElementById('num1').value;
    let strNum2 = document.getElementById('num2').value;
    let resultEl = document.querySelector('#calc-result span');
    let errorEl = document.getElementById('calc-error');
    
    // Reset thông báo lỗi
    errorEl.innerText = "";
    resultEl.innerText = "0";

    // Kiểm tra đầu vào rỗng
    if (strNum1 === "" || strNum2 === "") {
        errorEl.innerText = "Vui lòng nhập đầy đủ giá tiền và số lượng/giảm giá!";
        return;
    }

    // Ép kiểu (parseInt/parseFloat)
    let num1 = parseFloat(strNum1);
    let num2 = parseFloat(strNum2);

    if (isNaN(num1) || isNaN(num2)) {
        errorEl.innerText = "Dữ liệu nhập vào phải là số hợp lệ!";
        return;
    }

    // Xác định phép toán
    let ops = document.getElementsByName('operation');
    let selectedOp = "";
    for (let op of ops) {
        if (op.checked) {
            selectedOp = op.value;
            break;
        }
    }

    let finalResult = 0;

    // Tính toán
    switch (selectedOp) {
        case 'add':
            finalResult = num1 + num2;
            break;
        case 'sub':
            finalResult = num1 - num2;
            break;
        case 'mul':
            finalResult = num1 * num2;
            break;
        case 'div':
            if (num2 === 0) {
                errorEl.innerText = "Không thể chia cho 0! Vui lòng nhập số khác.";
                return;
            }
            finalResult = num1 / num2;
            break;
        default:
            errorEl.innerText = "Chưa chọn phép tính.";
            return;
    }

    // Cập nhật DOM, định dạng hiển thị tiền tệ
    resultEl.innerText = finalResult.toLocaleString('vi-VN');
}


// ----------------------------------------------------
// 2. ĐỔI GIAO DIỆN MÀU THEME 
// ----------------------------------------------------
function changeTheme() {
    let topicSelect = document.getElementById('topic').value;
    if (topicSelect === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}


// ----------------------------------------------------
// 3. ĐẾM KÝ TỰ 
// ----------------------------------------------------
function countChars() {
    let noteObj = document.getElementById('note');
    let textLength = noteObj.value.length;
    document.getElementById('char-count').innerText = `Đã nhập: ${textLength} ký tự`;
    
    // Lưu tạm vào LocalStorage
    localStorage.setItem("tempNote", noteObj.value);
}


// ----------------------------------------------------
// 4. KIỂM TRA HỢP LỆ FORM - VALIDATION 
// ----------------------------------------------------
function validateForm(event) {
    event.preventDefault();
    
    let isFormValid = true;
    
    // Kiểm tra Họ tên
    let fullname = document.getElementById('fullname').value.trim();
    let nameError = document.getElementById('name-error');
    if (fullname === "") {
        nameError.innerText = "Vui lòng nhập họ và tên của bạn!";
        isFormValid = false;
    } else {
        nameError.innerText = "";
    }
    
    // Kiểm tra Số điện thoại
    let phone = document.getElementById('phone').value.trim();
    let phoneError = document.getElementById('phone-error');
    
    if (phone === "") {
        phoneError.innerText = "Vui lòng nhập số điện thoại!";
        isFormValid = false;
    } else if (isNaN(phone)) {
        phoneError.innerText = "Số điện thoại chỉ được chứa chữ số!";
        isFormValid = false;
    } else if (phone.length < 9 || phone.length > 11) {
        phoneError.innerText = "Số điện thoại phải từ 9 đến 11 số!";
        isFormValid = false;
    } else {
        phoneError.innerText = "";
    }
    
    // Nếu dữ liệu hoàn toàn hợp lệ
    if (isFormValid) {
        alert("Đặt bàn thành công! Hẹn gặp bạn trong một ngày hè mát mẻ tại Sunnie Coffee.");
        
        // Reset form
        document.getElementById('booking-form').reset();
        countChars(); 
        localStorage.removeItem("tempNote"); 
    }
    
    return isFormValid;
}

// Reset lỗi khi người dùng bấm nút huỷ
function resetErrors() {
    document.getElementById('name-error').innerText = "";
    document.getElementById('phone-error').innerText = "";
    document.getElementById('calc-error').innerText = "";
    document.getElementById('char-count').innerText = "Đã nhập: 0 ký tự";
}
