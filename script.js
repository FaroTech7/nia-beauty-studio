// =========================================
// NIA BEAUTY STUDIO
// INTERACTIONS
// =========================================


// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK
const navItems = navLinks.querySelectorAll("a");

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// BOOKING FORM
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !service || !date || !time) {
    alert("Please complete all required fields.");
    return;
  }

  const formattedDate = new Date(date).toLocaleDateString(
    "en-NG",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const whatsappMessage = `
Hello NIA Beauty Studio,

I would like to make a booking.

Name: ${name}
Phone: ${phone}
Service: ${service}
Preferred Date: ${formattedDate}
Preferred Time: ${time}

Additional Details:
${message || "None"}

Thank you.
  `.trim();

  /*
    DEMO NUMBER

    Replace this with the business's actual WhatsApp number
    when this website is used for a real client.

    Do NOT put your personal number here.
  */

  const businessNumber = "234XXXXXXXXXX";

  const whatsappURL =
    `https://wa.me/${businessNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

  window.open(whatsappURL, "_blank");
});


// SET MINIMUM BOOKING DATE TO TODAY
const dateInput = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;