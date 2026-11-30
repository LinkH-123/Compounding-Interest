// Show the compound interest introduction and formula.
function showCompound() {//when user's crusor hovers over the compound interest tab, the compound interest introduction and formula will be displayed
    document.getElementById("compound-intro").hidden = false;
    document.getElementById("continuous-intro").hidden = true;
    document.getElementById("compound-formula").hidden = false;
    document.getElementById("continuous-formula").hidden = true;
    document.getElementById("compound-tab").className = "topic-tab selected";
    document.getElementById("continuous-tab").className = "topic-tab";
    document.getElementById("compound-tab").setAttribute("aria-pressed", "true");
    document.getElementById("continuous-tab").setAttribute("aria-pressed", "false");
}

// Show the continuous compounding introduction and formula.
function showContinuous() {//when user's crusor hovers over the continuous compounding tab, the continuous compounding introduction and formula will be displayed
    document.getElementById("compound-intro").hidden = true;
    document.getElementById("continuous-intro").hidden = false;
    document.getElementById("compound-formula").hidden = true;
    document.getElementById("continuous-formula").hidden = false;
    document.getElementById("compound-tab").className = "topic-tab";
    document.getElementById("continuous-tab").className = "topic-tab selected";
    document.getElementById("compound-tab").setAttribute("aria-pressed", "false");
    document.getElementById("continuous-tab").setAttribute("aria-pressed", "true");
}
