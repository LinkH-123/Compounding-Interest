var form = document.getElementById("calculator-form");
var result = document.getElementById("calculator-result");

function calculateAmount(event) {
    event.preventDefault();

    var principal = Number(document.getElementById("value-P").value);
    var rate = Number(document.getElementById("value-r").value) / 100;
    var time = Number(document.getElementById("value-t").value);
    var amount;

    if (document.getElementById("value-n")) {
        var periods = Number(document.getElementById("value-n").value);
        // A = P(1 + r/n)^(nt)
        amount = principal * Math.pow(1 + rate / periods, periods * time);
    } else {
        // A = Pe^(rt)
        amount = principal * Math.exp(rate * time);
    }

    document.getElementById("result-value").textContent = "$" + amount.toFixed(2);
    result.hidden = false;
}

function hideResult() {
    result.hidden = true;
}

form.addEventListener("submit", calculateAmount);
form.addEventListener("reset", hideResult);
form.addEventListener("input", hideResult);
