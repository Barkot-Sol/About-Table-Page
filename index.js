const tabEL = document.querySelectorAll(".tab-btn");
const contentEL = document.querySelectorAll(".content");
const overContainerEL = document.querySelector(".over-container");

overContainerEL.addEventListener("click", function(e){
    const id = e.target.dataset.id;
    if(id){
        tabEL.forEach(function(btn){
            btn.classList.remove("show-active");
            e.target.classList.add("show-active");
        });
        contentEL.forEach(function(a){
            a.classList.remove("active");
        });
        const display = document.getElementById(id);
        display.classList.add("active");
    }
});
