const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

function showMessage(){
    alert("Thank you for contacting Kamrul Hasan!");
}