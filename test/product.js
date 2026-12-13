// CRUD với Mock API 
//GET
async function getProducts() {
    const response = await fetch(
        "http://localhost:3000/products"
    );
    return await response.json();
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

    if(!response.ok) {
        throw new Error("Add product failed");
    }
    return await response.json();
}

addProduct({
    name: "Puma Running",
    price: 100, 
    category: "Shoes"
});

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
            method: "DELEtE"
        }
    );
    if(!response.ok) {
        throw new Error("Delete failed");
    }
}