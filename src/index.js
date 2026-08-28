import "./styles.css";

const form = document.querySelector("form");
const input = document.querySelector("input");
const display = document.querySelector(".display");
const main = document.querySelector(".main");
const maininfo = document.querySelector(".main-info");
const icon = document.querySelector(".icon");
const extra = document.querySelector(".extra");

function extractUsefulInfo(weather) {

    const today = weather.days[0];
    return {
        location:weather.resolvedAddress,
        temp:today.temp,
        feelsLike:today.feelslike,
        high:today.tempmax,
        low:today.tempmin,
        humidity:today.humidity,
        conditions:today.conditions,
        icon:today.icon,
    }
}

function getWeather(location) {
    
    return fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=2CLBX2KTSAP3NPZG6QP8TGM99`)
    .then((response)=>{
        if(response.ok) {
            return response.json();
        }
        else{
            throw new Error("Failed to fetch information!");
        }
    }).then((responseObj)=>{
        return extractUsefulInfo(responseObj);
    }).catch((error)=>{
        alert(error);
    })
}
getWeather("London").then((weather)=>{
  return weather;
});

function displayWeatherInfo(weather) {

    maininfo.replaceChildren();
    const temp = document.createElement("h1");
    temp.textContent = `${weather.temp} °F`;

    const location = document.createElement("h2");
    location.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>map-marker</title><path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" /></svg>${weather.location}`;

    const conditions = document.createElement("h2");
    conditions.textContent = weather.conditions;

    maininfo.appendChild(location);
    maininfo.appendChild(temp);
    maininfo.appendChild(conditions);
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const weatherData=getWeather(input.value).then((weatherData)=>{
        displayWeatherInfo(weatherData);
    });
})