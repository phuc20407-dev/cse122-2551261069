const danhSachKyQuan = [
    {
        stt: 1,
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        stt: 2,
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        stt: 3,
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        stt: 4,
        ten: "Fansipan",
        moTa: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        stt: 5,
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        stt: 6,
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg"
    }
];

function hienThiKyQuan() {
    const luoi = document.getElementById("luoi-ky-quan");
    if (!luoi) {
        return;
    }

    const fragment = document.createDocumentFragment();
    danhSachKyQuan.forEach(function (item) {
        const card = document.createElement("article");
        card.className = "the";

        const img = document.createElement("img");
        img.src = item.anh;
        img.alt = item.ten;

        const body = document.createElement("div");
        body.className = "noi-dung-the";

        const title = document.createElement("h2");
        title.textContent = item.stt + ". " + item.ten;

        const desc = document.createElement("p");
        desc.textContent = item.moTa;

        body.appendChild(title);
        body.appendChild(desc);
        card.appendChild(img);
        card.appendChild(body);
        fragment.appendChild(card);
    });

    luoi.appendChild(fragment);
}

hienThiKyQuan();
