/* Bai 12 - In lich to theo Ngay / Thang / Nam */

const oNam = document.getElementById("hien-nam");
const oThang = document.getElementById("hien-thang");
const oNgay = document.getElementById("hien-ngay");
const oThu = document.getElementById("hien-thu");
const oLoiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");

// Dinh dang thu bang tieng Viet theo bo nho may trinh duyet
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function vietHoaChuDau(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// Date dem thang tu 0 => thang 12 phai truyen vao la 11
function layTenThu(nam, thang, ngay) {
    return vietHoaChuDau(dinhDangThu.format(new Date(nam, thang - 1, ngay)));
}

function inLich(nam, thang, ngay) {
    oNam.textContent = nam;
    oThang.textContent = "Tháng " + thang;
    oNgay.textContent = ngay;
    oThu.textContent = layTenThu(nam, thang, ngay);
}

// Loi chao dua theo gio thuc te may tinh
function capNhatLoiChao() {
    const gio = new Date().getHours();
    let loi = "Chào buổi tối!";
    if (gio < 12) {
        loi = "Chào buổi sáng!";
    } else if (gio < 18) {
        loi = "Chào buổi chiều!";
    }
    oLoiChao.textContent = loi;
}

form.addEventListener("submit", function (event) {
    event.preventDefault(); // giu trang, khong tai lai

    const ngay = parseInt(document.getElementById("nhap-ngay").value, 10);
    const thang = parseInt(document.getElementById("nhap-thang").value, 10);
    const nam = parseInt(document.getElementById("nhap-nam").value, 10);

    inLich(nam, thang, ngay);
});

inLich(2026, 12, 24);
capNhatLoiChao();
