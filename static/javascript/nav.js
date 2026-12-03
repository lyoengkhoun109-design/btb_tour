document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname;
    const navbarLinks = document.querySelectorAll("[nav-list]");

    navbarLinks.forEach(link => {
        const linkPage = new URL(link.getAttribute("href"),window.location.origin).pathname;

        link.classList.remove("active");

        if (
            linkPage === "/"? currentPage === "/": currentPage.startsWith(linkPage)
        ) {
            link.classList.add("active");
        }
    });
});