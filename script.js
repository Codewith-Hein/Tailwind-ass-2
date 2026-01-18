const menu = document.getElementById("menu");
const menu_list = document.getElementById("menu_list");
const hero = document.getElementById("hero")
const clicks = document.querySelectorAll("#click");
const open = document.getElementById("open");






menu.addEventListener("click", () => {
    menu_list.classList.toggle("hidden");

    if (menu_list.classList.contains("hidden")) {
        hero.classList.remove("ml-[20%]")
        hero.classList.add("w-full")
    } else {
        hero.classList.remove('w-full');
        hero.classList.add('ml-[20%]');
    }

})




clicks.forEach((click) => {
    click.addEventListener("click", () => {
        const open = click.nextElementSibling;
        open.classList.toggle("hidden");

   

    });
});
