function convertCurrency() {

    let Amount = document.getElementById("amount").value;

    let Currency1 = document.getElementById("fromCurrency").value;

    let Currency2 = document.getElementById("toCurrency").value;

    if (Amount <= 0 || Amount === "") {
        alert("Enter valid amount");
        return;
    }

    getConverter(Amount, Currency1, Currency2);
}


async function getConverter(amount, from, to) {

    const url = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Currency conversion failed");
        }

        const result = await response.json();

        console.log(result);

        // Calculate converted amount
        let convertedAmount = amount * result.rate;

        // Display result
        document.getElementById("result").innerHTML =
            `Converted Amount: ${convertedAmount.toFixed(2)} ${to}`;

    }
    catch (error) {

        console.log(error);

        document.getElementById("result").innerHTML =
            "Something went wrong!";

    }

}