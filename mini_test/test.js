let products = [
    { stt: 1, id: "SPJ806NEC", name: "Laptop Dell XPS 13", price: "28.500.000 ₫", stock: 12 },
    { stt: 2, id: "SPJ806VAO", name: "Chuột Logitech MX Master", price: "1.850.000 ₫", stock: 34 },
    { stt: 3, id: "SPJ8067PK", name: "Bàn phím Keychron K2", price: "2.200.000 ₫", stock: 7 },
    { stt: 4, id: "SPJ806IHC", name: "Áo thun Basic Uniqlo", price: "390.000 ₫", stock: 0 },
    { stt: 5, id: "SPJ8061MB", name: "Cà phê rang xay 500g", price: "185.000 ₫", stock: 58 }
];

const saveData = () => {
    localStorage.setItem("listProducts", JSON.stringify(products));
};

const getData = () => {
    let data = localStorage.getItem("listProducts");
    if (data) {
        products = JSON.parse(data);
    }
};

getData();

const handleRenderData = () => {
    let tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
    products.forEach((product) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${product.stt}</td>
        <td class="td-id">${product.id}</td>
        <td class="td-name">${product.name}</td>
        <td class="td-price">${product.price}</td>
        <td class="center" style="font-weight: 700">${product.stock}</td>
        <td>
            <button class="btn btn-sm btn-edit">✏ Sửa</button>
            <button id="btn_delete" class="btn btn-sm btn-del">✕ Xóa</button>
        </td>`;

        tbody.appendChild(tr);
    });
};

handleRenderData();

let iName = document.getElementById("iName");
let iPrice = document.getElementById("iPrice");
let iStock = document.getElementById("iStock");
let buttonAddProduct = document.getElementById("btnSubmit");

buttonAddProduct.addEventListener("click", () => {
    let newProduct = {
        id: Date.now(),
        name: iName.value,
        price: iPrice.value,
        stock: iStock.value
    };

    products.push(newProduct);

    if (!iName) {
        alert("Vui lòng nhập tên sản phẩm.")
        return;
    }

    let duplicateName = products.find(product => product.name === iName);

    if (duplicateName) {
        alert("Tên sản phẩm đã tồn tại.");
        return;
    }

    if (iPrice <= 0) {
        alert("Giá phải là số dương lớn hơn 0");
    }

    if (iStock < 0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
    }

    handleRenderData();
    saveData();

    alert("Thêm sản phẩm thành công !");

    iName.value = "";
    iPrice.value = "";
    iStock.value = "";
});

let buttonDeleteProduct = document.getElementById("btn_delete");
    buttonDeleteProduct.addEventListener("click", () => {
        const deleteProduct = (id) => {
        let confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm không?");
        if (!confirmDelete) {
            return;
        }

        products = products.filter(product => product.id !== id);
        deleteProduct();
        saveData();
        handleRenderData();

        alert("Xóa sản phẩm thành công !");
    };
});