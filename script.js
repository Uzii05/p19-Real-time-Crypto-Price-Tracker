 async function getCryptoPrices() {

    try {
        const response = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd"
        );

        const data = await response.json();

        document.getElementById("btc").innerText =
            "$ " + data.bitcoin.usd;

        document.getElementById("eth").innerText =
            "$ " + data.ethereum.usd;

        document.getElementById("doge").innerText =
            "$ " + data.dogecoin.usd;

    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

// Call once when page loads
getCryptoPrices();

// Refresh every 10 seconds
setInterval(getCryptoPrices, 10000);
