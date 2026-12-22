const danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("nhap-viec");
const ulDanhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

function capNhatThongKe() {
    const chuaHoanThanh = danhSachViec.filter(function (v) {
        return !v.done;
    }).length;
    chanTrang.textContent = "Còn " + chuaHoanThanh + " việc chưa hoàn thành";
}

function renderDanhSach() {
    ulDanhSach.innerHTML = "";

    danhSachViec.forEach(function (viec) {
        const li = document.createElement("li");
        if (viec.done) {
            li.classList.add("done");
        }

        const trai = document.createElement("div");
        trai.className = "viec-trai";
        trai.addEventListener("click", function () {
            viec.done = !viec.done;
            renderDanhSach();
        });

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        trai.appendChild(oKiem);
        trai.appendChild(tenViec);

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";
        nutXoa.addEventListener("click", function () {
            const viTri = danhSachViec.findIndex(function (item) {
                return item.id === viec.id;
            });
            if (viTri !== -1) {
                danhSachViec.splice(viTri, 1);
                renderDanhSach();
            }
        });

        li.appendChild(trai);
        li.appendChild(nutXoa);
        ulDanhSach.appendChild(li);
    });

    capNhatThongKe();
}

formViec.addEventListener("submit", function (event) {
    event.preventDefault();
    const noiDung = inputViec.value.trim();
    if (!noiDung) {
        return;
    }
    danhSachViec.push({
        id: nextId,
        ten: noiDung,
        done: false
    });
    nextId += 1;
    inputViec.value = "";
    renderDanhSach();
});

renderDanhSach();
