import "./styles.css";

const body = document.querySelector("body");
const dialog = document.querySelector("dialog");
const header = document.querySelector("header");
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
function addSpinner() {
    dialog.showModal();
}
function removeSpinner() {
    dialog.close();
}
function loadMainInfo(weather) {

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
function loadExtraInfo(weather) {

    const feelsLike = document.createElement("div");
    feelsLike.innerHTML=`<h3>Feels Like</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>thermometer</title><path d="M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z" /></svg>`;
    const temp = document.createElement("h4");
    temp.textContent = `${weather.feelsLike} º${unit}`;
    feelsLike.appendChild(temp);

    const high = document.createElement("div");
    high.innerHTML=`<h3>High</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>arrow-up</title><path d="M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z" /></svg>`;
    const highTemp = document.createElement("h4");
    highTemp.textContent = `${weather.high} º${unit}`;
    high.appendChild(highTemp);

    const low = document.createElement("div");
    low.innerHTML=`<h3>Low</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>arrow-down</title><path d="M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z" /></svg>`;
    const lowTemp = document.createElement("h4");
    lowTemp.textContent = `${weather.low} º${unit}`;
    low.appendChild(lowTemp);

    const humidity = document.createElement("div");
    humidity.innerHTML=`<h3>Humidity</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>water-outline</title><path d="M12,3.77L11.25,4.61C11.25,4.61 9.97,6.06 8.68,7.94C7.39,9.82 6,12.07 6,14.23A6,6 0 0,0 12,20.23A6,6 0 0,0 18,14.23C18,12.07 16.61,9.82 15.32,7.94C14.03,6.06 12.75,4.61 12.75,4.61L12,3.77M12,6.9C12.44,7.42 12.84,7.85 13.68,9.07C14.89,10.83 16,13.07 16,14.23C16,16.45 14.22,18.23 12,18.23C9.78,18.23 8,16.45 8,14.23C8,13.07 9.11,10.83 10.32,9.07C11.16,7.85 11.56,7.42 12,6.9Z" /></svg>`;
    const h = document.createElement("h4");
    h.textContent = `${weather.humidity}%`;
    humidity.appendChild(h);

    const conditions = document.createElement("div");
    conditions.innerHTML=`<h3>Conditions</h3><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>cloud</title><path d="M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20Z" /></svg>`;
    const c = document.createElement("h4");
    c.textContent = weather.conditions;
    conditions.appendChild(c);

    extra.replaceChildren();
    extra.appendChild(feelsLike);
    extra.appendChild(high);
    extra.appendChild(low);
    extra.appendChild(humidity);
    extra.appendChild(conditions);
}
function getClassName(c) {
    if (!c) return "partially-cloudy";
    c = c.toLowerCase();
    if (c.includes("snow")) return "snow";
    if (c.includes("rain") || c.includes("showers")) return "rain";
    if (c.includes("wind")) return "wind";
    if (c.includes("overcast"))  return "overcast";
    if (c.includes("partially cloudy")) return "partially-cloudy";
    if (c.includes("clear"))  return "clear";
    if (c.includes("cloudy")) return "cloudy";
    return "partially-cloudy";
}
function displayWeatherInfo(weather) {
    loadMainInfo(weather);
    loadImage(weather.icon);
    loadExtraInfo(weather);
    body.className=getClassName(weather.conditions);
}
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    addSpinner();
    getWeather(input.value).then((weatherData)=>{
        removeSpinner();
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