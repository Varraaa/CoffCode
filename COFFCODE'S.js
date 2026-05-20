const menuIcon = document.getElementById("menu_icon");
const menuList = document.getElementById("menu_list")

menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("active");
})  