let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let savedName = localStorage.getItem("username") || '';
document.getElementById("username").value = savedName;

function displayBookings() {
    let list = document.getElementById("bookingList");
    list.innerHTML = "";

    let currentUser = document.getElementById("username").value.trim();

    bookings.sort(function (a, b) {
        let dateA = a.date + " " + a.time;
        let dateB = b.date + " " + b.time;

        return new Date(dateA) - new Date(dateB)
    });

    bookings.forEach(function (booking, index) {
        if (currentUser && booking.username !== currentUser) {
            return;
        }
        let item = document.createElement("li");

        let formattedDate = new Date(booking.date).toLocaleDateString();
        let today = new Date().toISOString().split("T")[0];

        item.innerText = booking.username + " - " + booking.room + " - " + formattedDate + " - " + booking.time;
        
        if (booking.date === today) {
            item.style.fontWeight = "bold";
            item.style.color = "green";
        }

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "delete";
        deleteBtn.className = "delete-btn";
        

        deleteBtn.addEventListener("click", function () {
            let confirmDelete = confirm("Are you sure you want to delete this booking?");

            if (confirmDelete) {
                bookings.splice(index, 1);
                localStorage.setItem("bookings", JSON.stringify(bookings));
                displayBookings();    
            }
            
    });

        item.appendChild(deleteBtn);
        list.appendChild(item);
    });
}
    document.getElementById("clearBtn").addEventListener("click", function () {
        bookings = [];
        localStorage.removeItem("bookings");
        document.getElementById("result").innerText = "All bookings cleared.";
        displayBookings();
    })

document.getElementById("bookBtn").addEventListener("click", function () {
    let username = document.getElementById("username").value;
    localStorage.setItem("username", username);

    let room = document.getElementById("room").value;
    let time = document.getElementById("time").value;
    let date = document.getElementById("date").value;

    console.log("date:", date, "time:", time);

    if (!username || !date || !time) {
        document.getElementById("result").innerText = 
            "Please enter your name. date and time.";
        return;
    }

    // check if booking already exists
    let exists = bookings.some(function (booking) {
        if (booking.date !== date) {
            return false;
        }

        let existingTime = parseInt(booking.time.split(":")[0]);
        let newTime = parseInt(time.split(":")[0]);
        let sameHour = Math.abs(existingTime - newTime) < 1;

        let sameRoomConflict = booking.room === room && sameHour;
        let sameUserConflict = booking.username === username && sameHour;

        return sameRoomConflict || sameUserConflict;

    });

    if (exists) {
        document.getElementById("result").innerText = 
            "This room is already booked, or this user already has a booking in that time slot!";
    } else {
        bookings.push({ username:username, room: room, date: date, time: time });

        localStorage.setItem("bookings", JSON.stringify(bookings));

        document.getElementById("date").value = "";
        document.getElementById("time").value = "";

        document.getElementById("result").innerText = room + " booked successfully for " + date + " at " + time;

        displayBookings();

    }

    document.getElementById("username").addEventListener("input", function () {
    displayBookings();
});

});

displayBookings();