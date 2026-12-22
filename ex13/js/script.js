function tenAnhSo(chuSo) {
    return "images/0" + chuSo + ".gif";
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng";
    }
    if (gio < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

let hienHaiCham = true;

function capNhat() {
    const hienTai = new Date();
    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    document.getElementById("gio-chuc").src = tenAnhSo(Math.floor(gio / 10));
    document.getElementById("gio-don-vi").src = tenAnhSo(gio % 10);

    document.getElementById("phut-chuc").src = tenAnhSo(Math.floor(phut / 10));
    document.getElementById("phut-don-vi").src = tenAnhSo(phut % 10);

    document.getElementById("giay-chuc").src = tenAnhSo(Math.floor(giay / 10));
    document.getElementById("giay-don-vi").src = tenAnhSo(giay % 10);

    hienHaiCham = !hienHaiCham;
    const haiCham1 = document.getElementById("hai-cham-1");
    const haiCham2 = document.getElementById("hai-cham-2");
    haiCham1.classList.toggle("an", !hienHaiCham);
    haiCham2.classList.toggle("an", !hienHaiCham);

    document.getElementById("loi-chao").textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
