// ------- UNIVERSAL VALUES ------- //
const toastContainer = document.querySelector(".toast-container")


// ------- THEME TOGGLE HANDLER ------- //
const themeToggle = document.querySelector('.theme-toggle')
const darkIcon = document.querySelector('.dark-icon')
const lightIcon = document.querySelector('.light-icon')

function setTheme(theme) {
    document.body.classList.toggle('dark', theme === 'dark')
    document.body.classList.toggle('light', theme === 'light')

    darkIcon.classList.toggle('hidden', theme === 'light')
    lightIcon.classList.toggle('hidden', theme === 'dark')

    localStorage.setItem('theme', theme)
}

// Load saved theme
const savedTheme = localStorage.getItem('theme')
setTheme(savedTheme === 'light' ? 'light' : 'dark')

// Handle theme toggle
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light'
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'

    setTheme(newTheme)
})


// ------- TOAST HANDLER ------- //
function showToast(title, message, type) {

    let toastType = ""

    if (type === "success") {
        toastType = `
        <svg class="h-5 w-5 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6 9 17l-5-5" />
        </svg>`
    } else if (type === "error") {
        toastType = `
        <svg class="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
        </svg>`
    } else {
        toastType = `
        <svg class="h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
        </svg>`
    }

    let tempToast = document.createElement("div")
    tempToast.className = "toast"
    tempToast.innerHTML = `
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
            ${toastType}
        </span>
        <div class="min-w-0 flex-1">
            <p class="text-sm font-bold">${title}</p>
            <p class="mt-0.5 text-xs text-text-secondary">${message}</p>
        </div>
        <button type="button" class="icon-btn h-7 w-7" title="Dismiss notification">
            <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
            </svg>
        </button>`

    toastContainer.append(tempToast)

    const dismissButton = tempToast.querySelector('button')

    dismissButton.addEventListener('click', () => {
        tempToast.remove()
    })

    setTimeout(() => {
        tempToast.remove()
    }, 3000);
}