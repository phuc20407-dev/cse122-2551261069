function tachToken(bieuThuc) {
    const tokens = [];
    let i = 0;

    while (i < bieuThuc.length) {
        const ch = bieuThuc[i];
        if (ch === " ") {
            i += 1;
            continue;
        }

        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let so = "";
            let coDauCham = false;
            while (i < bieuThuc.length && ((bieuThuc[i] >= "0" && bieuThuc[i] <= "9") || bieuThuc[i] === ".")) {
                if (bieuThuc[i] === ".") {
                    if (coDauCham) {
                        throw new Error("Số thập phân không hợp lệ");
                    }
                    coDauCham = true;
                }
                so += bieuThuc[i];
                i += 1;
            }
            if (so === ".") {
                throw new Error("Số không hợp lệ");
            }
            tokens.push({ type: "number", value: parseFloat(so) });
            continue;
        }

        if ("+-*/%()".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i += 1;
            continue;
        }

        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

function tinhBieuThucAnToan(bieuThuc) {
    const tokens = tachToken(bieuThuc);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function peek() {
        return tokens[pos] || null;
    }

    function consume() {
        const t = tokens[pos];
        pos += 1;
        return t;
    }

    function parseExpression() {
        let left = parseTerm();
        while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseUnary();
        while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
            const op = consume().value;
            const right = parseUnary();
            if ((op === "/" || op === "%") && right === 0) {
                throw new Error("Chia cho 0");
            }
            if (op === "*") {
                left *= right;
            } else if (op === "/") {
                left /= right;
            } else {
                left %= right;
            }
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const val = parseUnary();
            return op === "-" ? -val : val;
        }
        return parsePrimary();
    }

    function parsePrimary() {
        const token = peek();
        if (!token) {
            throw new Error("Thiếu toán hạng");
        }
        if (token.type === "number") {
            consume();
            return token.value;
        }
        if (token.type === "op" && token.value === "(") {
            consume();
            const val = parseExpression();
            if (!peek() || peek().value !== ")") {
                throw new Error("Thiếu dấu ngoặc đóng");
            }
            consume();
            return val;
        }
        throw new Error("Cú pháp không hợp lệ");
    }

    const result = parseExpression();
    if (pos !== tokens.length || !Number.isFinite(result)) {
        throw new Error("Biểu thức không hợp lệ");
    }
    return Math.round(result * 1e10) / 1e10;
}

if (typeof document !== "undefined") {
    const elPhepTinh = document.getElementById("phep-tinh");
    const elKetQua = document.getElementById("ket-qua");
    const banPhim = document.getElementById("ban-phim");

    let bieuThuc = "";
    let vuaTinh = false;

    function dinhDangHienThi(chuoi) {
        return chuoi
            .replace(/\*/g, " × ")
            .replace(/\//g, " ÷ ")
            .replace(/\+/g, " + ")
            .replace(/-/g, " − ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function capNhatManHinh(ketQuaHienThi) {
        elPhepTinh.textContent = bieuThuc ? dinhDangHienThi(bieuThuc) : "0";
        if (ketQuaHienThi !== undefined) {
            elKetQua.textContent = ketQuaHienThi;
        }
    }

    function xoaTatCa() {
        bieuThuc = "";
        vuaTinh = false;
        capNhatManHinh("0");
    }

    function tinhKetQua() {
        if (!bieuThuc) {
            return;
        }
        try {
            const ketQua = tinhBieuThucAnToan(bieuThuc);
            capNhatManHinh(String(ketQua));
            bieuThuc = String(ketQua);
            vuaTinh = true;
        } catch (err) {
            capNhatManHinh("Lỗi");
            bieuThuc = "";
            vuaTinh = true;
        }
    }

    function nhapKyTu(val) {
        const laToanTu = "+-*/%".includes(val);
        if (vuaTinh) {
            if (!laToanTu && val !== ")") {
                bieuThuc = "";
            }
            vuaTinh = false;
        }
        bieuThuc += val;
        capNhatManHinh();
    }

    banPhim.addEventListener("click", function (event) {
        const btn = event.target.closest("button");
        if (!btn) {
            return;
        }
        const action = btn.dataset.action;
        if (action === "clear") {
            xoaTatCa();
            return;
        }
        if (action === "equals") {
            tinhKetQua();
            return;
        }
        if (btn.dataset.value) {
            nhapKyTu(btn.dataset.value);
        }
    });

    document.addEventListener("keydown", function (event) {
        const key = event.key;
        if ("0123456789.+-*/%()".includes(key)) {
            nhapKyTu(key);
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            tinhKetQua();
        } else if (key === "Backspace") {
            bieuThuc = bieuThuc.slice(0, -1);
            vuaTinh = false;
            capNhatManHinh(bieuThuc ? elKetQua.textContent : "0");
        } else if (key === "Escape") {
            xoaTatCa();
        }
    });
}

if (typeof module !== "undefined") {
    module.exports = { tinhBieuThucAnToan };
}
