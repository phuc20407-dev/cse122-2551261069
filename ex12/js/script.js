function layLoiChaoTheoGio(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function dinhDangThu(date) {
    const chuoiThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
    return chuoiThu.charAt(0).toUpperCase() + chuoiThu.slice(1);
}

function capNhatToLich(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);
    const hopLe =
        date.getFullYear() === nam &&
        date.getMonth() === thang - 1 &&
        date.getDate() === ngay;

    if (!hopLe) {
        alert("Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại!");
        return;
    }

    document.getElementById("hien-thi-nam").textContent = nam;
    document.getElementById("hien-thi-thang").textContent = "Tháng " + thang;
    document.getElementById("hien-thi-ngay").textContent = ngay;
    document.getElementById("hien-thi-thu").textContent = dinhDangThu(date);
}

function khoiTaoLich() {
    const hienTai = new Date();
    const ngay = hienTai.getDate();
    const thang = hienTai.getMonth() + 1;
    const nam = hienTai.getFullYear();

    document.getElementById("ngay").value = ngay;
    document.getElementById("thang").value = thang;
    document.getElementById("nam").value = nam;

    capNhatToLich(ngay, thang, nam);
    document.getElementById("loi-chao").textContent = layLoiChaoTheoGio(hienTai.getHours());

    const form = document.getElementById("form-lich");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const inputNgay = parseInt(document.getElementById("ngay").value, 10);
        const inputThang = parseInt(document.getElementById("thang").value, 10);
        const inputNam = parseInt(document.getElementById("nam").value, 10);
        capNhatToLich(inputNgay, inputThang, inputNam);
    });
}

khoiTaoLich();
