const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const bookingDate = document.getElementById("booking-date");
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const todayDate = `${year}-${month}-${day}`;
bookingDate.min = todayDate;
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;
    const guests = document.getElementById("number-guests").value;
    if (!name || !email || !phone || !date || !time || !guests) {
        bookingMessage.textContent = "Please complete all required fields.";
        bookingMessage.className = "error";
        return;
    }
    if (!document.getElementById("customer-email").checkValidity()) {
        bookingMessage.textContent = "Please enter a valid email address.";
        bookingMessage.className = "error";
        return;
    }
    const phoneDigits = phone.replace(/[\s()+-]/g, "");
    if (!/^\d{7,15}$/.test(phoneDigits)) {
        bookingMessage.textContent = "Please enter a valid phone number.";
        bookingMessage.className = "error";
        return;
    }
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, "0");
    const currentDay = String(currentDate.getDate()).padStart(2, "0");
    const currentDateText = `${currentYear}-${currentMonth}-${currentDay}`;
    if (date < currentDateText) {
        bookingMessage.textContent = "Please select today or a future date.";
        bookingMessage.className = "error";
        return;
    }
    bookingMessage.textContent =
        `Thank you, ${name}! Your demo booking request for ${guests} guest(s) on ${date} at ${time} has been recorded on this page. This is not a confirmed restaurant reservation.`;
    bookingMessage.className = "success";
const bookingDetails = {
    date: date,
    time: time,
    guests: guests
};
localStorage.setItem(
    "crimsonBooking",
    JSON.stringify(bookingDetails)
);
});
$(document).ready(function() {
    $("#booking-info-btn").click(function() {
        $("#booking-info").slideToggle(400);
        const isOpen = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!isOpen));
        if (isOpen) {
            $(this).text("Show Booking Information");
        } else {
            $(this).text("Hide Booking Information");
        }
    });
});
const savedBooking = localStorage.getItem("crimsonBooking");
if (savedBooking) {
    const booking = JSON.parse(savedBooking);
    bookingMessage.textContent =
        `Last saved demo booking: ${booking.guests} guest(s) on ${booking.date} at ${booking.time}.`;
    bookingMessage.className = "success";

}