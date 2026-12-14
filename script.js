const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzaIvsoIUsP6yRcGsLpCfrm_8Np8pftfdm7jYdyKuAThpb7QXkv9XAl6qb3YdK4VtgdTA/exec";

const MIN_AGE = 16;
const MAX_AGE = 65;

const form = document.getElementById("applicationForm");
const submitBtn = document.getElementById("submitBtn");
const resultBox = document.getElementById("resultBox");
const quickPositionFilter = document.getElementById("quickPositionFilter");
const positionSelect = document.getElementById("position");
const tagChips = document.querySelectorAll(".tag-chip");
const scrollTopBtn = document.getElementById("scrollTopBtn");

function selectPosition(posValue) {
  if (positionSelect) {
    positionSelect.value = posValue;
  }
  if (quickPositionFilter) {
    quickPositionFilter.value = posValue;
  }
  tagChips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.pos === posValue);
  });
}

if (quickPositionFilter) {
  quickPositionFilter.addEventListener("change", function () {
    selectPosition(this.value);
  });
}

tagChips.forEach((chip) => {
  chip.addEventListener("click", function () {
    const clickedPos = this.dataset.pos;
    selectPosition(clickedPos);
    document
      .getElementById("ung-tuyen")
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

if (scrollTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.remove("hidden");
    } else {
      scrollTopBtn.classList.add("hidden");
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function showMessage(message, isError = false) {
  resultBox.textContent = message;
  resultBox.classList.remove("hidden");
  resultBox.classList.toggle("error", isError);
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const age = document.getElementById("age").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const genderEl = document.querySelector('input[name="gender"]:checked');
  const studentStatus = document.getElementById("studentStatus").value;
  const qualification = document.getElementById("qualification").value;
  const position = positionSelect.value;

  if (
    !fullName ||
    !age ||
    !contact ||
    !genderEl ||
    !studentStatus ||
    !qualification ||
    !position
  ) {
    showMessage(
      "Vui lòng điền đầy đủ các thông tin bắt buộc (*) trước khi gửi đơn.",
      true,
    );
    return;
  }

  const numericAge = Number(age);
  if (
    Number.isNaN(numericAge) ||
    numericAge < MIN_AGE ||
    numericAge > MAX_AGE
  ) {
    showMessage(
      `Độ tuổi tối thiểu ứng tuyển là ${MIN_AGE} tuổi. Vui lòng nhập độ tuổi từ ${MIN_AGE} đến ${MAX_AGE}.`,
      true,
    );
    return;
  }

  const payload = {
    fullName,
    age: numericAge,
    contact,
    gender: genderEl.value,
    studentStatus,
    qualification,
    position,
    submittedAt: new Date().toISOString(),
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Đang gửi đơn...";
  resultBox.classList.add("hidden");

  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    showMessage(
      `Cảm ơn ${fullName}! Đơn ứng tuyển vị trí "${position}" của bạn đã được gửi thành công. Chúng tôi sẽ liên hệ qua "${contact}" khi sắp xếp lịch trao đổi.`,
      false,
    );
    form.reset();
    selectPosition("");
  } catch (error) {
    showMessage(
      "Không thể gửi đơn lúc này do lỗi kết nối mạng. Vui lòng thử lại sau ít phút.",
      true,
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Gửi đơn ứng tuyển";
  }
});
/* Logo trên thanh điều hướng */
// Phóng to ảnh khi bấm vào trong khung không gian thực tế
const lightbox = document.getElementById("imageLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const zoomableImages = document.querySelectorAll(".zoomable-img");

if (lightbox && lightboxImg && zoomableImages.length > 0) {
  zoomableImages.forEach((img) => {
    img.addEventListener("click", function () {
      lightboxImg.src = this.src;
      lightboxImg.alt = this.alt;
      const captionEl = this.closest("figure")?.querySelector("figcaption");
      lightboxCaption.textContent = captionEl
        ? captionEl.textContent
        : this.alt;
      lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  closeLightboxBtn?.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
}
