// Show compound interest when the user hovers over, clicks, or focuses its button.
function showCompound() {
    // Show the compound introduction and hide the continuous introduction.
    document.getElementById("compound-intro").hidden = false;
    document.getElementById("continuous-intro").hidden = true;

    document.getElementById("compound-formula").hidden = false;
    document.getElementById("continuous-formula").hidden = true;

    document.getElementById("compound-tab").className = "topic-tab selected";
    document.getElementById("continuous-tab").className = "topic-tab";

    // Tell screen readers which topic button is selected.
    document.getElementById("compound-tab").setAttribute("aria-pressed", "true");
    document.getElementById("continuous-tab").setAttribute("aria-pressed", "false");
}

// Show continuous compounding when the user hovers over, clicks, or focuses its button.
function showContinuous() {
    // Hide the compound introduction and show the continuous introduction.
    document.getElementById("compound-intro").hidden = true;
    document.getElementById("continuous-intro").hidden = false;

    // Switch to the continuous compounding formula card at the top of the page.
    document.getElementById("compound-formula").hidden = true;
    document.getElementById("continuous-formula").hidden = false;

    document.getElementById("compound-tab").className = "topic-tab";
    document.getElementById("continuous-tab").className = "topic-tab selected";

    // Update the selected topic for people using screen readers.
    document.getElementById("compound-tab").setAttribute("aria-pressed", "false");
    document.getElementById("continuous-tab").setAttribute("aria-pressed", "true");
}
