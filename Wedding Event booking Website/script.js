document.getElementById("rsvpForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("guestName").value;
    const attendance = document.getElementById("attendance").value;
    const msg = document.getElementById("rsvpMsg");

    msg.innerHTML = `
        <div class="alert alert-success">
            Thank you ${name}! RSVP Status: ${attendance}
        </div>
    `;

    this.reset();
});
