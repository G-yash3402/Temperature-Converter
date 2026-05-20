function convertTemperature(){

    let temp = parseFloat(document.getElementById("tempInput").value);

    let unit = document.getElementById("unit").value;

    let result = document.getElementById("result");

    if(isNaN(temp)){

        result.innerHTML = "Please enter a valid number";

        return;
    }

    let celsius;
    let fahrenheit;
    let kelvin;

    if(unit === "celsius"){

        fahrenheit = (temp * 9/5) + 32;

        kelvin = temp + 273.15;

        result.innerHTML = 
        `${temp} °C = ${fahrenheit.toFixed(2)} °F <br>
         ${temp} °C = ${kelvin.toFixed(2)} K`;
    }

    else if(unit === "fahrenheit"){

        celsius = (temp - 32) * 5/9;

        kelvin = celsius + 273.15;

        result.innerHTML = 
        `${temp} °F = ${celsius.toFixed(2)} °C <br>
         ${temp} °F = ${kelvin.toFixed(2)} K`;
    }

    else if(unit === "kelvin"){

        celsius = temp - 273.15;

        fahrenheit = (celsius * 9/5) + 32;

        result.innerHTML = 
        `${temp} K = ${celsius.toFixed(2)} °C <br>
         ${temp} K = ${fahrenheit.toFixed(2)} °F`;
    }

}