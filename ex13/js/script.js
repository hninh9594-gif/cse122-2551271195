/* Bai 13 - Dong ho so dien tu thoi gian thuc (setInterval) */

const oGioChuc = document.getElementById("gio-chuc");
const oGioDv = document.getElementById("gio-dv");
const oPhutChuc = document.getElementById("phut-chuc");
const oPhutDv = document.getElementById("phut-dv");
const oGiayChuc = document.getElementById("giay-chuc");
const oGiayDv = document.getElementById("giay-dv");
const oLoiChao = document.getElementById("loi-chao");

// Anh xa mot chu so (0..9) sang duong dan anh 00.gif..09.gif
function layAnhSo(chuSo) {
    return "images/0" + chuSo + ".gif";
}

// Cap nhat mot cap anh (hang chuc va hang don vi) tu mot gia tri n
function hienThiCapSo(oChuc, oDv, n) {
    const chuc = Math.floor(n / 10);
    const dv = n % 10;

    oChuc.src = layAnhSo(chuc);
    oChuc.alt = String(chuc);
    oDv.src = layAnhSo(dv);
    oDv.alt = String(dv);
}

// Cap nhat loi chao theo gio thuc te cua he thong
function capNhatLoiChao(gio) {
    if (gio < 12) {
        oLoiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        oLoiChao.textContent = "Chào buổi chiều";
    } else {
        oLoiChao.textContent = "Chào buổi tối";
    }
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    hienThiCapSo(oGioChuc, oGioDv, gio);
    hienThiCapSo(oPhutChuc, oPhutDv, phut);
    hienThiCapSo(oGiayChuc, oGiayDv, giay);
    capNhatLoiChao(gio);
}

// Chay ngay khi mo trang, sau do tu dong cap nhat moi giay
capNhat();
setInterval(capNhat, 1000);
