// Find the form that contains the calculator inputs.
var form = document.getElementById("calculator-form");
var result = document.getElementById("calculator-result");

// Calculate the final amount when the visitor submits the form.
function calculateAmount(event) {
    // Stop the form from reloading the page.
    event.preventDefault();

    // Read the starting amount and change its input text into a number.
    var principal = Number(document.getElementById("value-P").value);
    // Divide the percentage by 100, so 5% becomes 0.05 in the formula.
    var rate = Number(document.getElementById("value-r").value) / 100;
    var time = Number(document.getElementById("value-t").value);
    var amount;

    // Only the regular compound interest page has a periods-per-year input.
    if (document.getElementById("value-n")) {
        var periods = Number(document.getElementById("value-n").value);
        // A = P(1 + r/n)^(nt). Math.pow raises the first value to the given power.
        amount = principal * Math.pow(1 + rate / periods, periods * time);
    } else {
        // A = Pe^(rt). Math.exp calculates e raised to the given power.
        amount = principal * Math.exp(rate * time);
    }

    // Add a dollar sign and round the displayed amount to two decimal places.
    document.getElementById("result-value").textContent = "$" + amount.toFixed(2);
    result.hidden = false;
}

// Hide an old answer when the inputs are edited or cleared.
function hideResult() {
    result.hidden = true;
}

// Run the calculation when the Calculate button submits the form.
form.addEventListener("submit", calculateAmount);
form.addEventListener("reset", hideResult);
// Hide the result as soon as the visitor changes an input.
form.addEventListener("input", hideResult);
