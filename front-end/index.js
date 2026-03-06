const submit = document.querySelector("#add");
const content = document.querySelector("#tableBody");

// POST API - Create new product
submit.addEventListener('click', (e) => {
    e.preventDefault();
    
    let productName = document.querySelector("#itemName").value.trim();
    let category = document.querySelector("#Category").value.trim();
    let stockCount = document.querySelector("#stockCount").value;
    let locationCode = document.querySelector("#locationCode").value.trim();

    // Validation
    if (!productName || !category || !locationCode) {
        alert("Please fill in all fields");
        return;
    }

    // Match DB column names exactly
    let formData = { 
        productName: productName, 
        category: category, 
        stockCount: stockCount, 
        locationCode: locationCode 
    };

    console.log("Sending data:", formData); // Debug

    fetch("http://localhost:3000/api/enrollments", {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    })
    .then(response => {
        console.log("Response status:", response.status);
        if (!response.ok) {
            return response.text().then(text => { throw new Error(text) });
        }
        return response.json();
    })
    .then(data => {
        console.log("Success:", data);
        alert("Product Added Successfully");
        getProducts(); // Refresh table instead of reload
    })
    .catch((error) => {
        console.error('Error:', error);
        alert("Failed to add product: " + error.message);
    });
});

// Load products on page load
window.addEventListener('load', () => {
    getProducts();
});

function getProducts() {
    console.log("Fetching products...");
    
    fetch('http://localhost:3000/api/enrollments')
    .then(response => {
        console.log("GET response status:", response.status);
        if (!response.ok) throw new Error('Server error: ' + response.status);
        return response.json();
    })
    .then(data => {
        console.log("Received data:", data);
        let html = "";
        
        if (data.length === 0) {
            html = `<tr><td colspan="6" style="text-align:center">No products found</td></tr>`;
        } else {
            data.forEach(element => {
                let lastUpdated = element.lastUpdated 
                    ? new Date(element.lastUpdated).toLocaleString() 
                    : 'N/A';
                
                html += `
                <tr>
                    <td>${element.id}</td>
                    <td>${element.productName || 'N/A'}</td>
                    <td>${element.category || 'N/A'}</td>
                    <td>${element.stockCount || 'N/A'}</td>
                    <td>${element.locationCode || 'N/A'}</td>
                    <td>${lastUpdated}</td>
                </tr>
                `;
            });
        }
        content.innerHTML = html;
    })
    .catch(error => {
        console.error('Error fetching products:', error);
        content.innerHTML = `<tr><td colspan="6" style="color:red; text-align:center">Error: ${error.message}</td></tr>`;
    });
}