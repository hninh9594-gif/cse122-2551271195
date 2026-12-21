/* Bai 22 - Chuyen doi giao dien Sang / Toi voi CSS Variables & JS */

const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

function capNhatTrangThai() {
    const dangToi = document.body.classList.contains("toi");
    congGat.setAttribute("aria-pressed", String(dangToi));
    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

congGat.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    capNhatTrangThai();
});

capNhatTrangThai();
