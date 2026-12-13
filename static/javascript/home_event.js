// =========================================================
//                 Dropdown functionality
// =========================================================

const title = document.getElementById("title");
const dropdown = title?.querySelector(".dropdown");
const titleText = document.getElementById("title-text");
const titleText2 = document.getElementById("title-text2");
const choiceContainer = document.getElementById("type_thing");
const choiceLists ={
    'Places' : document.getElementById("placeChoices"),
    'Hotels' : document.getElementById("hotelChoices"),
    'Foods' : document.getElementById("foodChoices")
}; 
const moreDetails = document.getElementById("moreDetails");
const DetialPage = {
    'Places' : "/my_app/place/",
    'Hotels' : "/my_app/hotel/",
    'Foods' : "/my_app/food/"
};

const cardGroups = document.querySelectorAll("[data-card-group]");

function showCardGroup(type) {
    cardGroups.forEach(group => {
        group.style.display =
            group.dataset.cardGroup === type ? "grid" : "none";
    });
}


Object.values(choiceLists).forEach(list=>{
    if(list) list.style.display = "none";
});

if(choiceContainer) choiceContainer.style.display="block";

const defaultList = choiceLists["Places"];
if(defaultList) defaultList.style.display="block";

const defaultPage = DetialPage["Places"];
if (moreDetails && defaultPage) {
    moreDetails.addEventListener("click", () => {
        window.location.href = defaultPage;
    });
};
showCardGroup("Places");

if (title && dropdown) {
    title.addEventListener("click", () => {
        const isOpen = getComputedStyle(dropdown).display !== "none";
        dropdown.style.display = isOpen ? "none" : "flex";
    });

    dropdown.querySelectorAll("li").forEach(option => {
        option.addEventListener("click", event => {
            event.stopPropagation();

            const selectedName = option.textContent.trim();

            showCardGroup(selectedName);

            if (titleText) titleText.textContent = selectedName;
            if (titleText2) titleText2.textContent = selectedName;

            dropdown.style.display = "none";

            Object.values(choiceLists).forEach(list=>{
                if(list) list.style.display = "none";
            });

            if (choiceContainer) choiceContainer.style.display = "block";
            const selectedList = choiceLists[selectedName];
            if (selectedList) selectedList.style.display = "block";
            
            if (moreDetails && titleText){
                moreDetails.addEventListener("click", ()=>{

                    const selectPage = DetialPage[titleText.textContent.trim()];
                    if (selectPage) window.location.href = selectPage;
                    
                });
            }

        });

    });

};
// ==========================================================
//                     Choice Filter 
// ==========================================================
let currentCategory = "all";

function filterCards(category, button) {
    currentCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    searchCards();
}

function searchCards() {
    const searchInput = document.getElementById("searchInput");
    const searchValue = searchInput ? searchInput.value.toLowerCase() : "";
    const cards = document.querySelectorAll(".tour-card");
    let visibleCount = 0;

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = text.includes(searchValue);
        const matchesCategory =
            currentCategory === "all" || cardCategory===currentCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    const noResults = document.getElementById("noResults");
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
    searchInput.addEventListener("input", searchCards);
}


// =========================================================
//                  Random button functionality
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
    const randomBtn = document.getElementById("Random-btn");
    const overlay = document.getElementById("randomModalOverlay");                    
    const cardImage = document.getElementById("randomCardImage");                   
    const cardTag = document.getElementById("randomCardTag");                    
    const cardName = document.getElementById("randomCardName");
    const cardLocation = document.getElementById("randomCardLocation");
    const cardLocationText = document.getElementById("randomCardLocationText");
    const okBtn = document.getElementById("randomOkBtn");
    const cancelBtn = document.getElementById("randomCancelBtn");
    const againBtn = document.getElementById("randomAgainBtn");
    const closeIcon = document.getElementById("randomCloseIcon");

    if (!randomBtn || !overlay) return;

    let selectedCard = null;
    let lastIndex = -1;

    function getAvailableCards() {
        const allCards = Array.from(document.querySelectorAll(".card-grid .tour-card"));
        const visibleCards = allCards.filter(card => card.offsetParent !== null);
        return visibleCards.length > 0 ? visibleCards : allCards;
    }

    function pickRandomCard() {
        const available = getAvailableCards();
        if (available.length === 0) return null;

        let idx = Math.floor(Math.random() * available.length);
        if (available.length > 1 && idx === lastIndex) {
            idx = (idx + 1 + Math.floor(Math.random() * (available.length - 1))) % available.length;
        }
        lastIndex = idx;
        return available[idx];
    }

    function showCardInModal(card) {
        selectedCard = card;
        const modalBox = overlay.querySelector(".random-modal");

        if (!card) {
            cardImage.style.display = "none";
            cardTag.style.display = "none";
            cardName.textContent = "No places available";
            cardLocation.style.display = "none";
            okBtn.disabled = true;
            againBtn.disabled = true;
        } else {
            const imgEl = card.querySelector(".card-image img");
            const tagEl = card.querySelector(".card-tag");
            const nameEl = card.querySelector("h3");
            const locEl = card.querySelector(".card-info span");

            if (imgEl && imgEl.getAttribute("src")) {
                cardImage.src = imgEl.getAttribute("src");
                cardImage.alt = imgEl.getAttribute("alt") || "";
                cardImage.style.display = "block";
            } else {
                cardImage.style.display = "none";
            }

            if (tagEl && tagEl.textContent.trim()) {
                cardTag.textContent = tagEl.textContent.trim();
                cardTag.style.display = "inline-block";
            } else {
                cardTag.style.display = "none";
            }

            cardName.textContent = nameEl ? nameEl.textContent.trim() : "Selected Place";
            if (locEl && locEl.textContent.trim()) {
                cardLocationText.textContent = locEl.textContent.trim();
                cardLocation.style.display = "flex";
            } else {
                cardLocation.style.display = "none";
            }
            okBtn.disabled = false;
            againBtn.disabled = false;
        }

        modalBox.classList.remove("is-popping");
        void modalBox.offsetWidth;
        modalBox.classList.add("is-popping");

        overlay.classList.add("is-open");
        overlay.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
        overlay.classList.remove("is-open");
        overlay.setAttribute("aria-hidden", "true");
    }

    function goToSelectedCard() {
        if (!selectedCard) {
            closeModal();
            return;
        }

        const targetUrl =
            selectedCard.dataset.url ||
            (selectedCard.querySelector("a.more-details") &&
                selectedCard.querySelector("a.more-details").getAttribute("href"));

        closeModal();

        if (targetUrl) {
            window.location.href = targetUrl;
            return;
        }

        document.querySelectorAll(".tour-card.random-card-highlight").forEach(el => {
            el.classList.remove("random-card-highlight");
        });

        selectedCard.scrollIntoView({ behavior: "smooth", block: "center" });
        selectedCard.classList.add("random-card-highlight");

        const details = selectedCard.querySelector("details.more-details");
        if (details) {
            details.open = true;
        }

        setTimeout(() => {
            if (selectedCard) {
                selectedCard.classList.remove("random-card-highlight");
            }
        }, 3000);
    }

    randomBtn.addEventListener("click", function () {
        showCardInModal(pickRandomCard());
    });

    againBtn.addEventListener("click", function () {
        showCardInModal(pickRandomCard());
    });

    cancelBtn.addEventListener("click", closeModal);
    closeIcon.addEventListener("click", closeModal);
    okBtn.addEventListener("click", goToSelectedCard);

    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && overlay.classList.contains("is-open")) {
            closeModal();
        }
    });
});
    
