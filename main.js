const cityTitle = document.getElementById("city-title");
const citySelect = document.getElementById("city-select");
const currentDate = document.getElementById("current-date");

const prayerTimes = ["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"];

function dateFormat(date){
    return date.toLocaleDateString("ar-EG",{
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

async function fetchPrayerTime(city){

    cityTitle.textContent = "مواقيت الصلاة - " + 
        citySelect.options[citySelect.selectedIndex].text;

    const today = new Date();
    currentDate.textContent = dateFormat(today);

    try{
        const response = await fetch(
            `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt&method=5`
        );

        const data = await response.json();

        if(data.code === 200){

            const timings = data.data.timings;

            prayerTimes.forEach(prayer => {
                document.getElementById(prayer).textContent =
                    timings[prayer].split(" ")[0];
            });
        }

    }catch(error){
        console.log("Error fetching prayer times:", error);
    }
}

citySelect.addEventListener("change", function(){
    fetchPrayerTime(this.value);
});

// تحميل القاهرة أول ما الصفحة تفتح
fetchPrayerTime("Cairo");