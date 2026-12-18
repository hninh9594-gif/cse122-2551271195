/* Bai 15 - Xu ly bam phim va tinh bieu thuc toan hoc an toan (khong dung eval) */

const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const banPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinhXong = false;

function chuanHoaHienThi(chuoi) {
    return chuoi
        .replace(/\*/g, "×")
        .replace(/\//g, "÷")
        .replace(/-/g, "−");
}

function capNhatManHinh(ketQuaHienThi) {
    oPhepTinh.textContent = bieuThuc;
    if (ketQuaHienThi !== undefined) {
        oKetQua.textContent = ketQuaHienThi;
    }
}

function xoaSach() {
    bieuThuc = "";
    vuaTinhXong = false;
    capNhatManHinh("0");
}

function themNgoac() {
    let soMo = 0;
    for (const ch of bieuThuc) {
        if (ch === "(") soMo++;
        else if (ch === ")") soMo--;
    }

    const cuoi = bieuThuc.slice(-1);
    const coTheDong = soMo > 0 && /[0-9.)]/.test(cuoi);

    if (vuaTinhXong) {
        bieuThuc = "";
        vuaTinhXong = false;
    }

    bieuThuc += coTheDong ? ")" : "(";
    capNhatManHinh();
}

function themKyTu(val) {
    const laPhepTinh = ["+", "−", "×", "÷", "%"].includes(val);

    if (vuaTinhXong) {
        if (laPhepTinh) {
            const kqCu = oKetQua.textContent;
            bieuThuc = kqCu === "Lỗi" ? "" : kqCu;
        } else {
            bieuThuc = "";
        }
        vuaTinhXong = false;
    }

    if (val === ".") {
        const phanSoCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
        if (phanSoCuoi && phanSoCuoi.includes(".")) return;
        if (!phanSoCuoi) bieuThuc += "0";
    }

    bieuThuc += val;
    capNhatManHinh();
}

/* Tach token va tinh bieu thuc bang bo phan tich de quy (an toan, khong dung eval) */
function tachToken(raw) {
    const normalized = raw
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");

    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
        const ch = normalized[i];

        if (/[0-9.]/.test(ch)) {
            let so = "";
            let coDauCham = false;
            while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
                if (normalized[i] === ".") {
                    if (coDauCham) throw new Error("So khong hop le");
                    coDauCham = true;
                }
                so += normalized[i++];
            }
            if (so === ".") throw new Error("So khong hop le");
            tokens.push({ type: "num", value: parseFloat(so) });
        } else if ("+-*/%()".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i++;
        } else {
            throw new Error("Ky tu khong hop le");
        }
    }

    return tokens;
}

function tinhBieuThuc(raw) {
    const tokens = tachToken(raw);
    if (tokens.length === 0) return 0;

    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        return tokens[pos++];
    }

    // expression = term (('+' | '-') term)*
    function parseExpression() {
        let value = parseTerm();
        while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseTerm();
            value = op === "+" ? value + right : value - right;
        }
        return value;
    }

    // term = unary (('*' | '/' | '%') unary)*
    function parseTerm() {
        let value = parseUnary();
        while (
            peek() &&
            peek().type === "op" &&
            (peek().value === "*" || peek().value === "/" || peek().value === "%")
        ) {
            const op = consume().value;
            const right = parseUnary();
            if (op === "*") {
                value *= right;
            } else if (op === "/") {
                if (right === 0) throw new Error("Chia cho 0");
                value /= right;
            } else {
                if (right === 0) throw new Error("Chia lay du cho 0");
                value %= right;
            }
        }
        return value;
    }

    // unary = ('+' | '-') unary | primary
    function parseUnary() {
        if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const operand = parseUnary();
            return op === "-" ? -operand : operand;
        }
        return parsePrimary();
    }

    // primary = NUMBER | '(' expression ')'
    function parsePrimary() {
        const tok = peek();
        if (!tok) throw new Error("Bieu thuc chua day du");

        if (tok.type === "num") {
            consume();
            return tok.value;
        }

        if (tok.type === "op" && tok.value === "(") {
            consume();
            const val = parseExpression();
            if (!peek() || peek().value !== ")") {
                throw new Error("Thieu dau dong ngoac");
            }
            consume();
            return val;
        }

        throw new Error("Cu phap khong hop le");
    }

    const result = parseExpression();
    if (pos !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Bieu thuc khong hop le");
    }

    // Lam tron sai so dau phay dong (vd: 0.1 + 0.2 = 0.3)
    return Math.round(result * 1e10) / 1e10;
}

function xuLyTinh() {
    if (!bieuThuc.trim()) return;

    try {
        const kq = tinhBieuThuc(bieuThuc);
        vuaTinhXong = true;
        capNhatManHinh(String(kq));
    } catch (_err) {
        vuaTinhXong = true;
        capNhatManHinh("Lỗi");
    }
}

// Lang nghe su kien bam phim tren man hinh
banPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) return;

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === "clear") {
        xoaSach();
    } else if (action === "paren") {
        themNgoac();
    } else if (action === "eval") {
        xuLyTinh();
    } else if (value !== undefined) {
        themKyTu(value);
    }
});

// Ho tro go ban phim vat ly
document.addEventListener("keydown", function (event) {
    const k = event.key;
    if (/^[0-9.]$/.test(k) || k === "+" || k === "%") {
        themKyTu(k);
    } else if (k === "-") {
        themKyTu("−");
    } else if (k === "*") {
        themKyTu("×");
    } else if (k === "/") {
        event.preventDefault();
        themKyTu("÷");
    } else if (k === "(" || k === ")") {
        themKyTu(k);
    } else if (k === "Enter" || k === "=") {
        event.preventDefault();
        xuLyTinh();
    } else if (k === "Backspace") {
        if (vuaTinhXong) {
            xoaSach();
        } else {
            bieuThuc = bieuThuc.slice(0, -1);
            capNhatManHinh();
        }
    } else if (k === "Escape" || k.toLowerCase() === "c") {
        xoaSach();
    }
});
