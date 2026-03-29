function bookRoom(room, price) {
    localStorage.setItem("room", room);
    localStorage.setItem("price", price);
    window.location.href = "booking.html";
}

function submitBooking(e) {
    e.preventDefault();
    alert("Booking Confirmed! 🎉");
}

function searchHotels() {
    let place = document.getElementById("destination").value.toLowerCase();
    let from = document.getElementById("fromDate").value;
    let to = document.getElementById("toDate").value;

    if (!place || !from || !to) {
        alert("Please fill all fields!");
        return;
    }

    if (new Date(from) > new Date(to)) {
        alert("From date cannot be after To date!");
        return;
    }

    if(place.includes("delhi")) {
        window.location.href = "rooms.html#delhi";
    }
    else if(place.includes("goa")) {
        window.location.href = "rooms.html#goa";
    }
    else if(place.includes("mumbai")) {
        window.location.href = "rooms.html#mumbai";
    }
    else {
        alert("No hotels found. Try Delhi, Goa, or Mumbai.");
    }
}

let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    index++;
    if (index >= slides.length) {
        index = 0;
    }

    slides[index].classList.add("active");
}

setInterval(showSlides, 3000); // change every 3 sec
function generateInvoice(e) {
    e.preventDefault();

    let name = document.querySelector("input[type='text']").value;
    let email = document.querySelector("input[type='email']").value;
    let room = document.getElementById("roomType").value;

    let details = `
Name: ${name} <br>
Email: ${email} <br>
Room: ${room}
`;

    document.getElementById("invoiceDetails").innerHTML = details;
    document.getElementById("invoiceModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("invoiceModal").style.display = "none";
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}