const KHOA = "dsViec";
let dsViec = JSON.parse(localStorage.getItem(KHOA) || "[]");

const form = document.getElementById("form-todo");
const oNhap = document.getElementById("o-nhap");
const ul = document.getElementById("ds-viec");
const thongKe = document.getElementById("thong-ke");
const nutXoaXong = document.getElementById("xoa-xong");

function luu() {
  localStorage.setItem(KHOA, JSON.stringify(dsViec));
}

function hienThi() {
  ul.innerHTML = "";
  dsViec.forEach((viec, i) => {
    const li = document.createElement("li");
    if (viec.xong) li.classList.add("xong");

    const span = document.createElement("span");
    span.textContent = viec.noiDung;
    span.addEventListener("click", () => {
      viec.xong = !viec.xong;
      luu();
      hienThi();
    });

    const nutXoa = document.createElement("button");
    nutXoa.textContent = "Xóa";
    nutXoa.addEventListener("click", () => {
      dsViec.splice(i, 1);
      luu();
      hienThi();
    });

    li.append(span, nutXoa);
    ul.appendChild(li);
  });
  const daXong = dsViec.filter(v => v.xong).length;
  thongKe.textContent = `Hoàn thành ${daXong}/${dsViec.length} việc`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const noiDung = oNhap.value.trim();
  if (noiDung === "") return;
  dsViec.push({ noiDung, xong: false });
  oNhap.value = "";
  luu();
  hienThi();
});

hienThi();

if (nutXoaXong) {
  nutXoaXong.addEventListener("click", () => {
    dsViec = dsViec.filter(v => !v.xong);
    luu();
    hienThi();
  });
}
const nutNenToi = document.getElementById("nut-nen-toi");
if (localStorage.getItem("nenToi") === "1") {
  document.body.classList.add("nen-toi");
  if (nutNenToi) nutNenToi.textContent = "Chế độ nền sáng";
}
if (nutNenToi) {
  nutNenToi.addEventListener("click", () => {
    const batToi = document.body.classList.toggle("nen-toi");
    localStorage.setItem("nenToi", batToi ? "1" : "0");
    nutNenToi.textContent = batToi ? "Chế độ nền sáng" : "Chế độ nền tối";
  });
}