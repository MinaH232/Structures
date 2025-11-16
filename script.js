/* =======================================================
   PROBLEM 1: SUM OF DISTINCT ELEMENTS OF TWO SETS
   ======================================================= */
function solveProblem1() {
    let setA = document.getElementById("set1").value.split(",").map(Number);
    let setB = document.getElementById("set2").value.split(",").map(Number);

    let sum = 0;

    // Add elements in setA not in setB
    for (let i = 0; i < setA.length; i++) {
        if (!setB.includes(setA[i])) {
            sum += setA[i];
        }
    }

    // Add elements in setB not in setA
    for (let j = 0; j < setB.length; j++) {
        if (!setA.includes(setB[j])) {
            sum += setB[j];
        }
    }

    document.getElementById("result1").innerHTML =
        "Sum of distinct elements: <strong>" + sum + "</strong>";
}



/* =======================================================
   PROBLEM 2: DOT PRODUCT & ORTHOGONALITY
   Using a procedure (no return value)
   ======================================================= */
function dot_product(v1, v2, resultObj) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    // Passing result by reference → modifying the object
    resultObj.value = ps;
}



/* Check orthogonality using the procedure */
function checkDotProduct() {

    let v1 = document.getElementById("v1").value.split(",").map(Number);
    let v2 = document.getElementById("v2").value.split(",").map(Number);

    if (v1.length !== v2.length) {
        document.getElementById("result2").innerHTML = "Vectors must have the same size!";
        return;
    }

    let resultObj = { value: 0 };

    dot_product(v1, v2, resultObj);

    let ps = resultObj.value;
    let message = "Dot Product = " + ps + "<br>";

    if (ps === 0) {
        message += "→ The vectors are <strong>Orthogonal</strong>";
    } else {
        message += "→ The vectors are <strong>Not Orthogonal</strong>";
    }

    document.getElementById("result2").innerHTML = message;
}
