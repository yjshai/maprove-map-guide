const form = document.querySelector("#print-size");
const imageWidth = document.querySelector("#image-width");
const printedWidth = document.querySelector("#printed-width");
const labelHeight = document.querySelector("#label-height");
const result = document.querySelector("#print-result");
const format = new Intl.NumberFormat("en", { maximumSignificantDigits: 3 });

function updatePrintSize() {
  if (!form.checkValidity()) {
    result.value = "Enter a positive size in each field.";
    return;
  }

  const height = labelHeight.valueAsNumber / imageWidth.valueAsNumber * printedWidth.valueAsNumber;
  result.value = Number.isFinite(height)
    ? `Estimated label height: ${format.format(height)} mm`
    : "Enter sizes within a practical range.";
}

form.addEventListener("input", updatePrintSize);
form.addEventListener("submit", (event) => event.preventDefault());
