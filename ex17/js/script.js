/* Bai 17 - Kiem tra du lieu bieu mau bang JavaScript (Form Validation) */

const formDk = document.getElementById("form-dk");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const thongBaoChung = document.getElementById("thong-bao-chung");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, tbEl, hopLe, thongBao) {
    input.classList.remove("ok", "loi");
    tbEl.classList.remove("ok", "loi");

    if (hopLe) {
        input.classList.add("ok");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        input.classList.add("loi");
        tbEl.classList.add("loi");
        tbEl.textContent = "✗ " + thongBao;
    }

    return hopLe;
}

function kiemTraHoTen() {
    const val = oHoTen.value.trim();
    if (!val) {
        return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (val.length < 2) {
        return datTrangThai(oHoTen, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return datTrangThai(oHoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const val = oEmail.value.trim();
    if (!val) {
        return datTrangThai(oEmail, tbEmail, false, "Email không được để trống");
    }
    if (!val.includes("@")) {
        return datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    }
    const phan = val.split("@");
    if (phan.length !== 2 || !phan[1] || !phan[1].includes(".")) {
        return datTrangThai(oEmail, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    if (!regexEmail.test(val)) {
        return datTrangThai(oEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    }
    return datTrangThai(oEmail, tbEmail, true);
}

function kiemTraMatKhau() {
    const val = oMatKhau.value;
    if (!val) {
        return datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu không được để trống");
    }
    if (val.length < 6) {
        return datTrangThai(oMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(oMatKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
    const val = oXacNhan.value;
    if (!val) {
        return datTrangThai(oXacNhan, tbXacNhan, false, "Vui lòng xác nhận lại mật khẩu");
    }
    if (val !== oMatKhau.value) {
        return datTrangThai(oXacNhan, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(oXacNhan, tbXacNhan, true);
}

oHoTen.addEventListener("input", function () {
    thongBaoChung.classList.remove("hien");
    kiemTraHoTen();
});

oEmail.addEventListener("input", function () {
    thongBaoChung.classList.remove("hien");
    kiemTraEmail();
});

oMatKhau.addEventListener("input", function () {
    thongBaoChung.classList.remove("hien");
    kiemTraMatKhau();
    if (oXacNhan.value.length > 0) {
        kiemTraXacNhan();
    }
});

oXacNhan.addEventListener("input", function () {
    thongBaoChung.classList.remove("hien");
    kiemTraXacNhan();
});

formDk.addEventListener("submit", function (event) {
    event.preventDefault();

    const okHoTen = kiemTraHoTen();
    const okEmail = kiemTraEmail();
    const okMatKhau = kiemTraMatKhau();
    const okXacNhan = kiemTraXacNhan();

    if (okHoTen && okEmail && okMatKhau && okXacNhan) {
        thongBaoChung.textContent = "✓ Đăng ký tài khoản thành công cho " + oHoTen.value.trim() + "!";
        thongBaoChung.classList.add("hien");
    } else {
        thongBaoChung.classList.remove("hien");
    }
});
