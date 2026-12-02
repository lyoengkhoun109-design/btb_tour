const title = document.getElementById("title");
const dropdown = title?.querySelector(".dropdown");
const cardBox = document.getElementById("card_box");
const titleText2 = document.getElementById("title-text2");

if(title && dropdown){
    title.addEventListener("click", function() {
        const isOpen = getComputedStyle(dropdown).display !== "none";
        dropdown.style.display = isOpen ? "none" : "flex";
    });
}

const titleText = document.getElementById("title-text");

[places, hotels, foods].forEach(option => {
    option.addEventListener("click", function (event) {
        event.stopPropagation();
        titleText.textContent = this.textContent.trim();
        titleText2.textContent = this.textContent.trim();
        dropdown.style.display = "none";
    });
});

