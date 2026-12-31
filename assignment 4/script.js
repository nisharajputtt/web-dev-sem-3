
let trains = [
    {
        id: 1,
        trainNumber: "12001",
        name: "Shatabdi Express",
        source: "Delhi",
        destination: "Agra",
        availableSeats: 5
    },
    {
        id: 2,
        trainNumber: "12951",
        name: "Mumbai Rajdhani",
        source: "Delhi",
        destination: "Mumbai",
        availableSeats: 0
    },
    {
        id: 3,
        trainNumber: "12627",
        name: "Karnataka Express",
        source: "Delhi",
        destination: "Bengaluru",
        availableSeats: 10
    }
];

let passengers = [];
let bookings = [];

function displayTrains() {

    const list = document.getElementById("trainList");
    const select = document.getElementById("train");

    list.innerHTML = "";
    select.innerHTML = "";

    trains.forEach(train => {

        list.innerHTML += `
            <div class="train">
                <h3>${train.trainNumber} - ${train.name}</h3>
                <p>${train.source} to ${train.destination}</p>
                <p>Available Seats: ${train.availableSeats}</p>
            </div>
        `;

        select.innerHTML += `
            <option value="${train.id}">
                ${train.name} - ${train.availableSeats} seats
            </option>
        `;
    });
}

// Query: searchTrains(source, destination)
function searchTrains() {

    const source = document.getElementById("source").value.trim();
    const destination = document.getElementById("destination").value.trim();

    const result = trains.filter(train =>
        train.source.toLowerCase() === source.toLowerCase() &&
        train.destination.toLowerCase() === destination.toLowerCase()
    );

    document.getElementById("searchResult").textContent =
        JSON.stringify(result, null, 2);
}

// Mutation: bookTicket(input)
document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = Number(document.getElementById("age").value);
    const trainId = Number(document.getElementById("train").value);
    const seatClass = document.getElementById("seatClass").value;

    const train = trains.find(t => t.id === trainId);

    if (!train) {
        document.getElementById("message").textContent =
            "Train not found";
        return;
    }

    if (!name || !Number.isInteger(age) || age < 1) {
        document.getElementById("message").textContent =
            "Enter valid passenger details";
        return;
    }

    if (train.availableSeats <= 0) {
        document.getElementById("message").textContent =
            "No seats available";
        return;
    }

    const passenger = {
        id: passengers.length + 1,
        name,
        age,
        bookings: []
    };

    passengers.push(passenger);

    const booking = {
        pnr: "PNR" + Date.now(),
        train,
        passenger,
        seatClass,
        status: "CONFIRMED"
    };

    train.availableSeats--;

    passenger.bookings.push({
        pnr: booking.pnr,
        seatClass,
        status: booking.status
    });

    bookings.push(booking);

    document.getElementById("message").textContent =
        "Ticket booked! Your PNR is " + booking.pnr;

    document.getElementById("bookingResult").textContent =
        JSON.stringify(booking, null, 2);

    this.reset();
    displayTrains();
});

// Query: bookingByPNR(pnr)
function findBooking() {

    const pnr = document.getElementById("pnr").value.trim();

    const booking = bookings.find(b => b.pnr === pnr);

    document.getElementById("bookingResult").textContent =
        JSON.stringify(
            booking || { message: "Booking not found" },
            null,
            2
        );
}

// Mutation: cancelTicket(pnr)
function cancelBooking() {

    const pnr = document.getElementById("pnr").value.trim();

    const booking = bookings.find(b => b.pnr === pnr);

    if (!booking) {
        alert("Booking not found");
        return;
    }

    if (booking.status === "CANCELLED") {
        alert("Booking already cancelled");
        return;
    }

    booking.status = "CANCELLED";
    booking.train.availableSeats++;

    const ticket = booking.passenger.bookings.find(
        b => b.pnr === pnr
    );

    if (ticket) {
        ticket.status = "CANCELLED";
    }

    document.getElementById("bookingResult").textContent =
        JSON.stringify(booking, null, 2);

    alert("Ticket cancelled successfully");

    displayTrains();
}

displayTrains();
