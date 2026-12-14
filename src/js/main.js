const themetoggle = document.querySelector('.theme-toggle')

themetoggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.add("light")
        document.body.classList.remove("dark")

    } else {
        document.body.classList.add("dark")
        document.body.classList.remove("light")
    }
})

