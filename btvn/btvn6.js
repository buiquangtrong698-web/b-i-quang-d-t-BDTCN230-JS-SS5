
let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let totalReader;

while (true) {
    totalReader = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
    if (Number.isInteger(totalReader) && totalReader > 0) break;
    alert("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < totalReader; i++) {
    let cardId = "";
    let name = "";
    let books = "";
    let days = 0;

    while (true) {
        cardId = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":").trim();
        if (cardId === "") {
            alert("Mã thẻ không được để trống!");
            continue;
        }

        let check = false;
        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === cardId) {
                check = true;
                break;
            }
        }

        if (check) {
            alert("Mã thẻ bị trùng!");
        } else {
            break;
        }
    }

    while (true) {
        name = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":").trim();
        if (name !== "") break;
        alert("Tên không hợp lệ!");
    }

    while (true) {
        books = prompt(
            "Nhập các mã sách đang mượn của bạn đọc thứ " + (i + 1) + " (cách nhau bởi dấu phẩy):"
        ).trim();
        if (books !== "") break;
        alert("Chuỗi mã sách không hợp lệ!");
    }

    while (true) {
        days = Number(prompt("Nhập số ngày quá hạn của bạn đọc thứ " + (i + 1) + ":"));
        if (Number.isInteger(days) && days >= 0) break;
        alert("Số ngày quá hạn phải >= 0!");
    }

    readerCardIds.push(cardId);
    readerNames.push(name);
    borrowedBookCodes.push(books);
    overdueDays.push(days);
}

let count = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        count++;
    }
}

let listJsPyt = [];
let posMax = 0;
let count_7 = 0;

console.log("Danh sách bạn đọc quá hạn (" + totalReader + " người):");

for (let i = 0; i < readerCardIds.length; i++) {
    console.log(
        (i + 1) + ". Mã thẻ: " + readerCardIds[i] +
        " | Tên: " + readerNames[i] +
        " | Sách đang mượn: " + borrowedBookCodes[i] +
        " | Quá hạn: " + overdueDays[i] + " ngày"
    );

    let tempBooks = borrowedBookCodes[i].toUpperCase();
    if (tempBooks.indexOf("JS") !== -1 && tempBooks.indexOf("PYT") !== -1) {
        listJsPyt.push(readerCardIds[i]);
    }

    if (overdueDays[i] > overdueDays[posMax]) {
        posMax = i;
    }

    if (overdueDays[i] >= 7) {
        count_7++;
    }
}

console.log("");
console.log("Tổng số bạn đọc quá hạn >= 10 ngày: " + count);

console.log("");
console.log("Các bạn đọc đang mượn cả sách JS* và PYT*: " + listJsPyt.join(", "));

console.log("");
console.log(
    "Bạn đọc có số ngày quá hạn cao nhất: " +
    readerNames[posMax] + " (" + overdueDays[posMax] + " ngày)"
);

console.log("");

if (count_7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count_7 >= 1 && count_7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
