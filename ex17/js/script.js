const formDk = document.getElementById("form-dk");
const inputHoTen = document.getElementById("ho-ten");
const inputEmail = document.getElementById("email");
const inputMatKhau = document.getElementById("mat-khau");
const inputXacNhan = document.getElementById("xac-nhan");
const ketQuaGui = document.getElementById("ket-qua-gui");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    const val = inputHoTen.value.trim();
    const tb = document.getElementById("tb-ho-ten");
    if (!val) {
        return datTrangThai(inputHoTen, tb, false, "Họ và tên không được để trống");
    }
    if (val.length < 2) {
        return datTrangThai(inputHoTen, tb, false, "Họ và tên phải có tối thiểu 2 ký tự");
    }
    return datTrangThai(inputHoTen, tb, true);
}

function kiemTraEmail() {
    const val = inputEmail.value.trim();
    const tb = document.getElementById("tb-email");
    if (!val) {
        return datTrangThai(inputEmail, tb, false, "Email không được để trống");
    }
    if (!val.includes("@")) {
        return datTrangThai(inputEmail, tb, false, "Email không hợp lệ (thiếu @)");
    }
    if (!regexEmail.test(val)) {
        return datTrangThai(inputEmail, tb, false, "Email không hợp lệ (thiếu tên miền)");
    }
    return datTrangThai(inputEmail, tb, true);
}

function kiemTraMatKhau() {
    const val = inputMatKhau.value;
    const tb = document.getElementById("tb-mat-khau");
    if (val.length < 6) {
        return datTrangThai(inputMatKhau, tb, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return datTrangThai(inputMatKhau, tb, true);
}

function kiemTraXacNhan() {
    const val = inputXacNhan.value;
    const tb = document.getElementById("tb-xac-nhan");
    if (!val) {
        return datTrangThai(inputXacNhan, tb, false, "Vui lòng xác nhận mật khẩu");
    }
    if (val !== inputMatKhau.value) {
        return datTrangThai(inputXacNhan, tb, false, "Mật khẩu xác nhận không khớp");
    }
    return datTrangThai(inputXacNhan, tb, true);
}

inputHoTen.addEventListener("input", kiemTraHoTen);
inputEmail.addEventListener("input", kiemTraEmail);
inputMatKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (inputXacNhan.value.length > 0) {
        kiemTraXacNhan();
    }
});
inputXacNhan.addEventListener("input", kiemTraXacNhan);

formDk.addEventListener("submit", function (event) {
    event.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        ketQuaGui.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        ketQuaGui.textContent = "";
    }
});
