const themetoggle = document.querySelector('.theme-toggle')

themetoggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.add("light")
        document.body.classList.remove("dark")
        localStorage.setItem("theme", "light")

    } else {
        document.body.classList.add("dark")
        document.body.classList.remove("light")
        localStorage.setItem("theme", "dark")
    }
})

const savedTheme = localStorage.getItem("theme")

if (savedTheme === "light" || savedTheme === "dark") {
    if (savedTheme === "dark") {
        document.body.classList.add("dark")
        document.body.classList.remove("light")
    } else {
        document.body.classList.add("light")
        document.body.classList.remove("dark")
    }
}