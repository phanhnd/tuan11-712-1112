const productList = document.querySelector("#product-list");

async function getProducts() {
    try {
        const response = await fetch(
            "http://localhost:3000/products"
        );

        //Kiem tra HTTP status
        if(!response.ok) {
            throw new Error("Khong the lay du lieu");
        }

        //Chuyen JSON thanh JS Array
        const products = await response.json();

        //Render du lieu
        renderProducts(products);
    } catch (error) {
        console.error(error);
        productList.textContent = "Co loi xay ra!";
    }
}


//POST
async function addProduct(product) {
    const response = await fetch(
        "http://localhost:3000/products",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(product)
        }
    );

    if(!response.ok){
        throw new Error("Add product failed");
    }

    return await response.json();
}

//PUT
async function updateProduct(id, product) {
    const response = await fetch(
        `http://localhost:3000/products/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        }
    );

    if(!response.ok) {
        throw new Error("Update failed");
    }

    return await response.json();
}

//DELETE 
async function deleteProduct(id){
    const response = await fetch(
        `http://localhost:3000/products/${id}`,
        {
            method: "DELETE"
        }
    );

    if(!response.ok) {
        throw new Error("Delete failed");
    }
}


function renderProducts(products){
    productList.innerHTML = products.map(product => `
        <div class="product">
            <h3>${product.name}</h3>
            <p>Price: $${product.price}</p>
            <p>Category: ${product.category}</p>
        </div>
    `).join("");
}

//Khoi chay 
getProducts();

