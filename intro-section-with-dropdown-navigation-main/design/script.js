// Optional JavaScript for click dropdowns

const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {

    dropdown.addEventListener("click", function(e){

        e.stopPropagation();

        this.classList.toggle("active");

    });

});

document.addEventListener("click", () => {

    dropdowns.forEach(dropdown => {

        dropdown.classList.remove("active");

    });

});