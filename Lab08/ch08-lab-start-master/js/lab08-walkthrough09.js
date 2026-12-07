function calculateTax(amount, tax) {
    return amount * tax();
}

function calculateTotal(price, quantity, isCanadian) {
    var subtotal = price * quantity;
    var taxRate = isCanadian ? 0.05 : 0;
    var taxAmount = calculateTax(subtotal, function () {
        return taxRate;
    });

    return {
        subtotal: subtotal,
        taxRate: taxRate,
        taxAmount: taxAmount,
        total: subtotal + taxAmount
    };
}

function formatCurrency(amount) {
    return "$" + amount.toFixed(2);
}

var form = document.getElementById("calculator");
var priceInput = document.getElementById("price");
var quantityInput = document.getElementById("quantity");
var isCanadianInput = document.getElementById("isCanadian");
var validationMessage = document.getElementById("validation-message");

function updateCalculation() {
    var price = priceInput.valueAsNumber;
    var quantity = quantityInput.valueAsNumber;
    var validPrice = Number.isFinite(price) && price >= 0;
    var validQuantity = Number.isInteger(quantity) && quantity >= 1;

    priceInput.setAttribute("aria-invalid", String(!validPrice));
    quantityInput.setAttribute("aria-invalid", String(!validQuantity));

    if (!validPrice || !validQuantity) {
        validationMessage.textContent = "Vui lòng nhập giá từ 0 trở lên và số lượng là số nguyên lớn hơn 0.";
        document.getElementById("subtotal").textContent = "—";
        document.getElementById("tax-rate").textContent = "—";
        document.getElementById("tax-formula").textContent = "—";
        document.getElementById("tax").textContent = "—";
        document.getElementById("total").textContent = "—";
        return;
    }

    validationMessage.textContent = "";
    var calculation = calculateTotal(price, quantity, isCanadianInput.checked);
    var ratePercent = calculation.taxRate * 100;

    document.getElementById("subtotal").textContent = formatCurrency(calculation.subtotal);
    document.getElementById("tax-rate").textContent = ratePercent + "%";
    document.getElementById("tax-formula").textContent =
        formatCurrency(calculation.subtotal) + " × " + ratePercent + "% = " +
        formatCurrency(calculation.taxAmount);
    document.getElementById("tax").textContent = formatCurrency(calculation.taxAmount);
    document.getElementById("total").textContent = formatCurrency(calculation.total);
}

form.addEventListener("input", updateCalculation);
form.addEventListener("change", updateCalculation);
updateCalculation();
