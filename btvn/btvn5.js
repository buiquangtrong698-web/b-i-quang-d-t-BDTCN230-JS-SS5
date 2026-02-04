let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let books = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < books; i++) {
    let id = "";
    let name = "";
    let category = "";
    let quantity = 0;

    while (true) {
        id = prompt("Nhập mã sách thứ " + (i + 1) + ":").trim();
        if (id === "") {
            alert("Mã sách không được để trống!");
            continue;
        }

        let duplicate = false;
        for (let j = 0; j < booksId.length; j++) {
            if (booksId[j] === id) {
                duplicate = true;
                break;
            }
        }

        if (duplicate) {
            alert("Mã sách bị trùng!");
        } else {
            break;
        }
    }

    while (true) {
        name = prompt("Nhập tên sách thứ " + (i + 1) + ":").trim();
        if (name !== "") break;
        alert("Tên sách không hợp lệ");
    }

    while (true) {
        category = prompt(
            "Nhập các thể loại của sách thứ " + (i + 1) + " (cách nhau bởi dấu phẩy):").trim();
        if (category !== "") break;
        alert("Thể loại không hợp lệ");
    }

    while (true) {
        quantity = Number(prompt("Nhập số lượng tồn kho của sách thứ " + (i + 1) + ":"));
        if (Number.isInteger(quantity) && quantity >= 0) break;
        alert("Số lượng phải là số nguyên >= 0");
    }

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(category);
    inventoryQuantity.push(quantity);
}

let countLapTrinh = 0;

for (let i = 0; i < booksCategory.length; i++) {
    let cat = booksCategory[i].toLowerCase();

    if (cat.indexOf("lập trình") !== -1) {
        countLapTrinh++;
    }
}

console.log("Tổng số sách thuộc thể loại 'Lập trình': " + countLapTrinh);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");

for (let i = 0; i < booksCategory.length; i++) {
    let cat = booksCategory[i].toLowerCase();

    if (cat.indexOf("javascript") !== -1 && cat.indexOf("web") !== -1) {
        console.log(booksId[i]);
    }
}

let minIndex = 0;

for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
    "Mã sách: " + booksId[minIndex] +
    "; Tên sách: " + booksName[minIndex] +
    "; Tồn kho: " + inventoryQuantity[minIndex]
);