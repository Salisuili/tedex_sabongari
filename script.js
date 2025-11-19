// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const mobileMenu = document.getElementById("mobileMenu")

mobileMenuBtn.addEventListener("click", () => {
  mobileMenuBtn.classList.toggle("active")
  mobileMenu.classList.toggle("active")
})

// Close mobile menu when a link is clicked
document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuBtn.classList.remove("active")
    mobileMenu.classList.remove("active")
  })
})

// Ticket Selection
let selectedTicket = null
const ticketCards = document.querySelectorAll(".ticket-card")
const checkoutSection = document.getElementById("checkoutSection")
const checkoutForm = document.getElementById("checkoutForm")

ticketCards.forEach((card) => {
  card.addEventListener("click", () => {
    // Remove previous selection
    ticketCards.forEach((c) => c.classList.remove("selected"))

    // Add selection to clicked card
    card.classList.add("selected")
    selectedTicket = card.dataset.ticket

    // Show checkout section
    checkoutSection.style.display = "block"
    checkoutSection.scrollIntoView({ behavior: "smooth" })
  })
})

// Form Submission
checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault()
  alert(`Thank you for selecting the ${selectedTicket} ticket! Proceeding to payment...`)
  checkoutForm.reset()
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

document.querySelectorAll(".btn-primary, .btn-outline").forEach((btn) => {
  btn.addEventListener("click", function () {
    const href = this.getAttribute("href")
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    } else if (this.textContent.includes("Get Tickets")) {
      document.getElementById("tickets").scrollIntoView({ behavior: "smooth" })
    }
  })
})

const newsletterForm = document.querySelector(".newsletter-form")
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for subscribing! Check your email for updates.")
    newsletterForm.reset()
  })
}

const speakerApplyBtn = document.querySelector(".cta-box .btn-primary")
if (speakerApplyBtn) {
  speakerApplyBtn.addEventListener("click", () => {
    alert("Thank you for your interest! Please email us at speakers@tedxsabongari.com with your details.")
  })
}
