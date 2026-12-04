// Thay đường dẫn Web App URL từ Google Apps Script vào đây
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzHaQqjJQjouMcAqHKn17SU3QsXN3aXC0RlPGmzcBeu4GTBoj4qpMF-kQmyMxrzWD1pDg/exec";

const form = document.getElementById("applicationForm");
const resultBox = document.getElementById("resultBox");
const submitBtn = form.querySelector(".btn-submit");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn trang web tải lại

  // Lấy dữ liệu từ các ô nhập
  const fullName = document.getElementById("fullName").value.trim();
  const age = document.getElementById("age").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const isStudent = document.querySelector(
    'input[name="isStudent"]:checked',
  ).value;
  const qualification = document.getElementById("qualification").value;
  const position = document.getElementById("position").value;

  // Kiểm tra định dạng Số điện thoại (9-11 số) hoặc Email hợp lệ
  const phoneRegex = /^(0|\+84)[0-9]{8,10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!phoneRegex.test(contact) && !emailRegex.test(contact)) {
    alert(
      "Vui lòng nhập đúng định dạng Số điện thoại (ví dụ: 0912345678) hoặc Email (ví dụ: abc@gmail.com)!",
    );
    document.getElementById("contact").focus();
    return;
  }

  // Đổi trạng thái nút bấm khi đang gửi
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang gửi hồ sơ...";

  // Đóng gói dữ liệu
  const formData = {
    fullName: fullName,
    age: age,
    contact: contact,
    gender: gender,
    isStudent: isStudent,
    qualification: qualification,
    position: position,
  };

  // Gửi dữ liệu sang Google Sheets
  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors", // Bắt buộc dùng no-cors khi gửi tới Google Apps Script từ trình duyệt
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  })
    .then(() => {
      // Hiển thị thông báo thành công
      resultBox.classList.remove("hidden");
      resultBox.style.backgroundColor = "#ecfdf5";
      resultBox.style.borderColor = "#10b981";
      resultBox.style.color = "#065f46";
      resultBox.innerHTML = `
            <strong>Gửi đơn ứng tuyển thành công!</strong><br>
            Cảm ơn <b>${fullName}</b> đã đăng ký vị trí <b>${position}</b>.<br>
            Chúng tôi sẽ liên hệ qua <b>${contact}</b> trong thời gian sớm nhất.
        `;

      // Xóa trắng form sau khi gửi xong
      form.reset();
    })
    .catch((error) => {
      // Hiển thị thông báo nếu mất mạng hoặc lỗi link
      resultBox.classList.remove("hidden");
      resultBox.style.backgroundColor = "#fef2f2";
      resultBox.style.borderColor = "#ef4444";
      resultBox.style.color = "#991b1b";
      resultBox.innerHTML = `<strong>Có lỗi xảy ra!</strong> Không thể gửi hồ sơ lúc này, vui lòng kiểm tra lại kết nối mạng và thử lại.`;
      console.error("Lỗi:", error);
    })
    .finally(() => {
      // Mở lại nút bấm
      submitBtn.disabled = false;
      submitBtn.textContent = "Gửi Đơn Ứng Tuyển";
    });
});
