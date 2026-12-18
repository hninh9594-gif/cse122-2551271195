/* Bai 16 - Ung dung Quan ly danh sach viec can lam (To-do List) */

const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
    { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
    { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
];

let maTiepTheo = 4;

function capNhatBoDem() {
    const soChuaXong = danhSachViec.filter(function (viec) {
        return !viec.hoanThanh;
    }).length;
    chanTrangEl.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

function hienThiDanhSach() {
    danhSachEl.innerHTML = "";

    if (danhSachViec.length === 0) {
        const dongTrong = document.createElement("li");
        dongTrong.className = "trong";
        dongTrong.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
        danhSachEl.appendChild(dongTrong);
        capNhatBoDem();
        return;
    }

    danhSachViec.forEach(function (viec) {
        const li = document.createElement("li");
        if (viec.hoanThanh) {
            li.classList.add("done");
        }
        li.dataset.id = String(viec.id);

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";
        oKiem.setAttribute("role", "checkbox");
        oKiem.setAttribute("aria-checked", String(viec.hoanThanh));

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.addEventListener("click", function () {
            doiTrangThai(viec.id);
        });

        nutXoa.addEventListener("click", function (event) {
            event.stopPropagation();
            xoaViec(viec.id);
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSachEl.appendChild(li);
    });

    capNhatBoDem();
}

function themViec(tenMoi) {
    const noiDung = tenMoi.trim();
    if (!noiDung) return;

    danhSachViec.push({
        id: maTiepTheo++,
        ten: noiDung,
        hoanThanh: false
    });

    oNhap.value = "";
    oNhap.focus();
    hienThiDanhSach();
}

function doiTrangThai(id) {
    danhSachViec = danhSachViec.map(function (viec) {
        if (viec.id === id) {
            return {
                id: viec.id,
                ten: viec.ten,
                hoanThanh: !viec.hoanThanh
            };
        }
        return viec;
    });
    hienThiDanhSach();
}

function xoaViec(id) {
    danhSachViec = danhSachViec.filter(function (viec) {
        return viec.id !== id;
    });
    hienThiDanhSach();
}

formThem.addEventListener("submit", function (event) {
    event.preventDefault();
    themViec(oNhap.value);
});

hienThiDanhSach();
