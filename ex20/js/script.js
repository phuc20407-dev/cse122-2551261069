const anhDemo = document.getElementById("anh-demo");
const thanhNut = document.getElementById("thanh-nut");
const cacNut = thanhNut.querySelectorAll(".nut");

thanhNut.addEventListener("click", function (event) {
    const nut = event.target.closest(".nut");
    if (!nut) {
        return;
    }

    const fxClass = nut.dataset.fx;
    anhDemo.className = fxClass;

    cacNut.forEach(function (item) {
        item.classList.toggle("active", item === nut);
    });
});
