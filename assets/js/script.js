window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar")
    if (this.window.scrollY > 20) {
        navbar.classList.add("scrolled")
    } else {
        navbar.classList.remove("scrolled")
    }
})

document.querySelector("#to-top").addEventListener("click", () => {
    let topInterval = setInterval(() => {
        let arrowTop = document.body.scrollTop > 0 ? document.body : document.documentElement
        if (arrowTop.scrollTop > 0) {
            arrowTop.scrollTop = arrowTop.scrollTop - 50
        }
        if (arrowTop.scrollTop < 1) {
            clearInterval(topInterval)
        }
    }, 10)
}, false)

function showScroll() {
    let topButton = document.getElementById("to-top")
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        topButton.classList.add("show")
    } else {
        topButton.classList.remove("show")
    }
}

window.onscroll = () => {
    showScroll()
}

const menuBtn = document.getElementById("menu-btn")
const navLinks = document.getElementById("nav-links")
const menuIcon = document.querySelector("i")

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open")

    const isOpen = navLinks.classList.contains("open")
    menuIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line")
})
