document.getElementById("search-btn").addEventListener('click', () => getLocation());

let meteoData;
const weatherIcon = { sunny : "bi-brightness-high", cloudy : "bi-cloud", cloudSun : "bi-cloud-sun", rainy : "bi-cloud-drizzle",
                        night : "bi-moon", nightCloudy : "bi-cloud-moon", default : "bi-question"};
let phase = 0;

async function getMeteo(latitude,longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&hourly=temperature_2m,precipitation_probability,cloud_cover,weather_code&current=temperature_2m,is_day,precipitation,rain,weather_code&timezone=Europe%2FBerlin`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    return data;
}

function meteoIcon(meteoState, timeOfDay = 1) {
    let symbol;
    switch(meteoState) {
        case 0: timeOfDay ? symbol = "sunny" : symbol = "night";
            break;
        case 1:
        case 2: timeOfDay ? symbol = "cloudSun" : symbol = "nightCloudy";
            break;
        case 3: symbol = "cloudy";
            break;
        case 61: 
        case 63: 
        case 65: symbol = "rainy";
            break;
        default: symbol = "default";
    }
    return symbol;
}

function templateCasella(itemData, is_day = true) {
    // crea una struttura univoca per gli oggetti delle liste
    return `<div class="bit">
            <span class="temp">${itemData["temperature"]}°</span><br>
            <span class="templateIcon"><i class="bi ${weatherIcon[meteoIcon(itemData["weather_code"], is_day)]}"></i></span><br>
            <span class="timespan">${itemData["time"]}</span><br>
            </div>`    
}

function formTemplateHourly(templateData) {
    // crea la lista di oggetti per le ore
    let content = "";
    let nowDate = new Date();
    for (let i = nowDate.getHours() ; i < nowDate.getHours() + 5 ; i++){
        content += templateCasella({temperature : templateData["temperature_2m"][i], weather_code : templateData["weather_code"][i], time : String(templateData["time"][i]).split('T')[1]}, i < 18 ? true : false)
    }
    return content;
}

function formTemplateDaily(templateData) {
    // crea la lista di oggetti per i giorni
    let content = "";
    let varDate;
    for (let i = 0; i < 5; i++){
        varDate = dayOfWeek(templateData["time"][i])
        content += templateCasella({temperature : templateData["temperature_2m_max"][i], weather_code : templateData["precipitation_probability_max"][i] > 33 ? 65 : 0, time : dayOfWeek(templateData["time"][i])});
    }
    return content;
}
function dayOfWeek(templateDate) {
    var targetTime = new Date(templateDate)
    var day = ["Dom","Lun","Mar","Mer","Gio","Ven","Sab"];
    return day[targetTime.getDay() ]  + " " + targetTime.getUTCDate();
}

function parseData(meteoData, cityName = {nome:"Busto Arsizio", provincia:"Varese"}) {
    let content = "";
    switch (phase) {
        case (2): content = ` 
                            <div id="previsionContainer">
                                ${formTemplateDaily(meteoData["daily"])}
                            </div>
                            `
            break;
        case (1): content = ` 
                            <div id="previsionContainer">
                                ${formTemplateHourly(meteoData["hourly"])}
                            </div>
                            `
            break;
        case (0): content = `<div id="todayContainer"><h1>${meteoData["current"]["temperature_2m"] + " " + meteoData["current_units"]["temperature_2m"]} </h1>
                                <p>${cityName.nome}, ${cityName.provincia}<br>${meteoData["current"]["precipitation"] ? meteoData["current"]["precipitation"] + " " 
                                    + meteoData["current_units"]["precipitation"] : "" }</p> </div>
                                <div id="todayIcon"><i class="bi ${weatherIcon[meteoIcon(meteoData["current"]["weather_code"],meteoData["current"]["is_day"])]}"></i>
                            </div>`
            break;
    }
    return content;
}

// Esegue automaticamente al caricamento
meteoData = await getMeteo(45.61128,8.84914);
document.getElementById('mainDiv').innerHTML = parseData(meteoData);
updateIndicator();
document.getElementById('mainDiv').addEventListener('click', () => {
    phase = (phase + 1) % 3; 
    document.getElementById('mainDiv').innerHTML = parseData(meteoData);
    updateIndicator();
    });


function updateIndicator() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === phase) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}



async function getLocation() {
    let location = document.getElementById("search-text").value;
    let API_URL = `https://geocoding-api.open-meteo.com/v1/search?name=${location.split(' ').join('+')}&count=10&language=it&format=json`;

    const response = await fetch(API_URL);
    const coordinates = await response.json();
    const cityContainer = document.getElementById("city-container");
    cityContainer.innerHTML = "";
    for (let item of coordinates.results){
        const div = document.createElement("div");
        div.className = "city-item";
        div.textContent = `${item.name}, ${item.country}`;
        div.addEventListener("click", async () => {
            cityContainer.classList.remove("visible");
            meteoData = await getMeteo(item.latitude, item.longitude);
            document.getElementById('mainDiv').innerHTML = parseData(meteoData, {nome: item.name, provincia: item.admin2});
        });
        cityContainer.appendChild(div);
    }
    cityContainer.classList.add("visible");
}