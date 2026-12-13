async function getReviews() {
    try {
        const response = await fetch(
            'http://localhost:3000/reviews'
        );

        if (!response.ok) {
            throw new Error("khong the lay du lieu");
        }

        console.log(response);

        const reviews = await response.json();

        console.log(reviews);
        console.log(reviews[0]);
        console.log(reviews[0].content);
    } catch (error) {
        console.error(error);
    }
}

//POST
async function addProduct(review) {
    const response = await fetch(
        `http://localhost:3000/reviews`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(review)
        }
    )
    
    return await response.json();
}


//DELETE 
async function deleteProduct(id) {
    const response = await fetch(
        `http://localhost:3000/reviews/${id}`,
        {
            method: "DELETE"
        }
    );

    if(!response.ok) {
        throw new Error("Delete failed");
    }
}

//PUT 
async function updateProduct(id, review) {
    const response = await fetch(
        `http://localhost:3000/reviews/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(review)
        }
    );

    if(!response.ok) {
        throw new Error("Update failed");
    }

    return await response.json();
}

// deleteProduct("RW1");
getReviews();