var days_html = document.getElementById('days');
    var hours_html = document.getElementById('hours');
    var minutes_html = document.getElementById('minutes');
    var seconds_html = document.getElementById('seconds');

    let targetDate = new Date("2026-08-14T00:00:00");

    function updateCountdown() {
        let now = new Date();
        let difference = targetDate.getTime() - now.getTime();

        if (difference <= 0) {
            clearInterval(interval);
            days_html.innerHTML = '0';
            hours_html.innerHTML = '0';
            minutes_html.innerHTML = '0';
            seconds_html.innerHTML = '0';
            return;
        }

        let totalSeconds = Math.floor(difference / 1000);
        let days = Math.floor(totalSeconds / (60 * 60 * 24));
        let hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
        let minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
        let seconds = totalSeconds % 60;

        days_html.innerHTML = days;
        hours_html.innerHTML = hours;
        minutes_html.innerHTML = minutes;
        seconds_html.innerHTML = seconds;
    }

    updateCountdown(); // Run immediately
    let interval = setInterval(updateCountdown, 1000);
