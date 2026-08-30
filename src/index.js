import "./styles.css";

const form = document.querySelector("form");
const input = document.querySelector("input");
const switchBtn = document.querySelector(".switchbtn button");
const display = document.querySelector(".display");
const main = document.querySelector(".main");
const maininfo = document.querySelector(".main-info");
const icon = document.querySelector(".icon");
const extra = document.querySelector(".extra");

let unit="F";
let weatherDataInCelsius;
let weatherDataInFahrenheit;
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
function fahrenheitToCelsius(temp) {
    let ctemp=(temp-32)*5/9;
    return Math.round(ctemp*100)/100;
}
function objInCelsius(weather) {

    return {
        location:weather.location,
        temp:fahrenheitToCelsius(weather.temp),
        feelsLike:fahrenheitToCelsius(weather.feelsLike),
        high:fahrenheitToCelsius(weather.high),
        low:fahrenheitToCelsius(weather.low),
        humidity:weather.humidity,
        conditions:weather.conditions,
        icon:weather.icon,
    }
}
function getWeather(location) {
    
    return fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=2CLBX2KTSAP3NPZG6QP8TGM99`)
    .then((response)=>{
        if(response.ok) {
            return response.json();
        }
        else{
            throw new Error("Failed to fetch information. Try again!!");
        }
    }).then((responseObj)=>{
        return extractUsefulInfo(responseObj);
    }).catch((e)=>{
        alert(e);
        return undefined;
    })
}

async function loadImage(imgName) {
    try{
        const imgModule = await import(`.././assets/${imgName}.svg`);
    
        const img = document.createElement("img");
        img.src = imgModule.default;
    
        icon.replaceChildren();
        icon.appendChild(img);
    }
    catch{
        icon.innerHTML="Failed to load weather-icon!!";
        return;
    }
}
function displayWeatherInfo(weather) {

    maininfo.replaceChildren();
    const temp = document.createElement("h1");
    temp.textContent = `${weather.temp} °${unit}`;

    const location = document.createElement("h2");
    location.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>map-marker</title><path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z" /></svg>${weather.location}`;

    const conditions = document.createElement("h2");
    conditions.textContent = weather.conditions;

    maininfo.appendChild(location);
    maininfo.appendChild(temp);
    maininfo.appendChild(conditions);

    loadImage(weather.icon);

}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    getWeather(input.value).then((weatherData)=>{
        if(weatherData===undefined) {
            return;
        }
        weatherDataInFahrenheit=weatherData;
        weatherDataInCelsius=objInCelsius(weatherData);

        if(unit=="F") {
            displayWeatherInfo(weatherDataInFahrenheit);
        }
        else{
            displayWeatherInfo(weatherDataInCelsius);
        }
    });
})
switchBtn.addEventListener("click",()=>{
    if(weatherDataInCelsius===undefined) return;
    unit=(unit=="F") ? "C" : "F";
    switchBtn.textContent = (unit=="F") ? "Celsius" : "Farenheit";
    if(unit=="F") {
        displayWeatherInfo(weatherDataInFahrenheit);
    }
    else{
        displayWeatherInfo(weatherDataInCelsius);
    }
})