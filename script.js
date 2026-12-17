const input=document.querySelector("#placeholder");
const icon=document.querySelector("#state_icon");
const search=document.querySelector("#search_btn");
const temp=document.querySelector("#temp");
let city_display=document.querySelector("#name");
const humidity=document.querySelector("#hum_prtg");
const speed=document.querySelector("#speed_amount");
let error=document.querySelector("#error");
//the icons
const icons={
    clear:"weather-app-img/images/clear.png",
    clouds:"weather-app-img/images/clouds.png",
    drizzle:"weather-app-img/images/drizzle.png",
    mist:"weather-app-img/images/mist.png",
    rain:"weather-app-img/images/rain.png",
    snow:"weather-app-img/images/snow.png"
};


search.addEventListener("click",async()=>{
    try{
    error.style.display="none";
    const city=input.value;
    const URL1=`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    const response=await fetch(URL1);
    const place=await response.json();
    console.log(place);
    const lat=place.results[0].latitude;
    const long=place.results[0].longitude;
    console.log(lat);
    console.log(long);
    const URL2=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
    const response2=await fetch(URL2);
    const result=await response2.json();
    city_display.innerText=city;
    temp.innerText=`${result.current.temperature_2m}°c`;
    humidity.innerText=`${result.current.relative_humidity_2m}%`;
    speed.innerText=`${result.current.wind_speed_10m}km/h`;
    const code=result.current.weather_code; 
    console.log(code);  
    if(code==0 || code==1){
        icon.src=icons.clear;
    }
    else if(code==2 || code==3){
        icon.src=icons.clouds;
    }
    else if(code==45 || code==48 ){
        icon.src=icons.mist;
    }
    else if(code>=51 && code<=57){
        icon.src=icons.drizzle;
    }
    else if(code>=71 && code<=77){
        icon.src=icons.snow;
    }
    else{
        icon.src=icons.rain;
    }
}catch(err){
    error.style.display="block";
}
}

)


