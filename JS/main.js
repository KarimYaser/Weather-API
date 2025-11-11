// Create Request Normal method

//  function getRequest (){
//     var request= new XMLHttpRequest();
// request.open('GET',"https://api.weatherapi.com/v1/search.json?key=8f6a856125544913851164936251111&q=lon")
// request.send();

// request.addEventListener("readystatechange",  function (){
//     if(request.readyState === 4){
//         if (request.status >= 200 && request.status < 300){
//             console.log(JSON.parse(request.response));

//         }
//     }
// })
//  }

//  getRequest();

var city = document.querySelector(".city");
var condition =document.querySelector(".weather-sky")
var temp = document.querySelector(".degree") ;
var icon = document.querySelector(".weather-icon") ;
var windSpeed = document.querySelector(".wind-speed");
var windDirection = document.querySelector(".wind-direction");

// Async method
var cities;
var response;
async function getRequest() {
  var response = await fetch(
    "http://api.weatherapi.com/v1/current.json?key=8f6a856125544913851164936251111&q=russia"
  );
  var cities = await response.json();
  console.log(cities);

  city.innerHTML = cities.location.name;
  condition.innerHTML = cities.current.condition.text;
  if (cities.current.condition.text == "Clear" || "Sunny"){
    icon.innerHTML= `<img src="./images/113(1).png" alt="">`
  }else if (cities.current.condition.text ==="Partly cloudy" || "Cloudy"){
    icon.innerHTML= `<img src="./images/116.png" alt="">`

  }
//   icon.innerHTML = cities.current.condition.icon;
  temp.innerHTML = cities.current.temp_c;
  windSpeed.innerHTML = cities.current.wind_kph;
  windDirection.innerHTML = cities.current.wind_dir;

  displayCities(cities);
}
getRequest();

function displayCities() {
  // var citesCondition = ""

  for (var i = 0; i < cities; i++) {
    city.innerHTML = cities.location.name;
  }
}
// displayCities();
