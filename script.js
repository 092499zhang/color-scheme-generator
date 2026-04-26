const btn = document.getElementById("generateButton");
const colorPicker = document.getElementById("colorPicker");
const colorSelection = document.getElementById("colorSelection");
const colorPanel = document.getElementById("colorPanel");

btn.addEventListener("click", () => {
  const choosenColor = colorPicker.value.slice(1);
  const colorSelected = colorSelection.value;
  fetch(
    `https://www.thecolorapi.com/scheme?hex=${choosenColor}&mode=${colorSelected}`,
  )
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      colorPanel.innerHTML = "";
      for (let i = 0; i < data.colors.length; i++) {
        console.log(i);
        const singleColor = document.createElement("div");
                let colorFont = data.colors[i].hex.value;
        singleColor.style.backgroundColor = data.colors[i].hex.value;
                singleColor.classList.add('colorBlock');        
const text = document.createElement("p");
text.innerText=colorFont;
singleColor.appendChild(text);
        colorPanel.appendChild(singleColor);
        text.style.color = "white";
      }
    });
});
