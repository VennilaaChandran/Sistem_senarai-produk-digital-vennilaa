const btnProduk = document.getElementById("btnProduk");
const produkContainer = document.getElementById("produk-container");
const loading = document.getElementById("loading");

btnProduk.addEventListener("click", getProduk);

async function getProduk() {

    produkContainer.innerHTML = "";
    loading.innerHTML = "Sedang memuatkan data...";

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Ralat mendapatkan data");
        }

        const data = await response.json();

        // Sahkan struktur data
        console.log("Data API:", data);

        loading.innerHTML = "";

        data.slice(0, 20).forEach(post => {

            produkContainer.innerHTML += `
                <div class="card">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;
        });

    } catch (error) {

        loading.innerHTML = "";
        produkContainer.innerHTML = `
            <p class="error">
                Gagal mendapatkan data. Sila cuba lagi.
            </p>
        `;

        console.error("Error:", error);
    }
}