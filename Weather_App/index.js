
//API URL
//  https://api.open-meteo.com/v1/forecast?latitude=X&longitude=Y

/*
Returns data in this format:
{
    "latitude": 52.52,
    "longitude": 13.419,
    "elevation": 44.812,
    "generationtime_ms": 2.2119,
    "utc_offset_seconds": 0,
    "timezone": "Europe/Berlin",
    "timezone_abbreviation": "CEST",
    "hourly": {
        "time": ["2022-07-01T00:00", "2022-07-01T01:00", "2022-07-01T02:00", ...],
        "temperature_2m": [13, 12.7, 12.7, 12.5, 12.5, 12.8, 13, 12.9, 13.3, ...]
    },
    "hourly_units": {
        "temperature_2m": "°C"
    }
}

Returns error in this format:
{
    "error": true, 
    "reason": "Cannot initialize WeatherVariable from invalid String value
	    tempeture_2m for key hourly" 
}
*/

//Fetch New York data using coordinates 40.73 latitude, -73.93 longitude
fetch('https://api.open-meteo.com/v1/forecast?latitude=40.73&longitude=-73.93')
  .then(response => response.json())
  .then(data => {
    console.log(JSON.stringify(data));
  });




//API call for finding the location based on coordinates... or finding coordinates based on location
// https://geocoding-api.open-meteo.com/v1/search?name=N&latitude=X&longitude=Y&language=en&format=json

/*
Returns results in an array as:
"results": [
        {
            "id": 2950159,
            "name": "Berlin",
            "latitude": 52.52437,
            "longitude": 13.41053,
            "elevation": 74.0,
            "feature_code": "PPLC",
            "country_code": "DE",
            "admin1_id": 2950157,
            "admin2_id": 0,
            "admin3_id": 6547383,
            "admin4_id": 6547539,
            "timezone": "Europe/Berlin",
            "population": 3426354,
            "postcodes": [
                "10967",
                "13347"
            ],
            "country_id": 2921044,
            "country": "Deutschland",
            "admin1": "Berlin",
            "admin2": "",
            "admin3": "Berlin, Stadt",
            "admin4": "Berlin"
        },

        {
        ...
        }
    ]
*/

//Get New York's coordinates
fetch('https://geocoding-api.open-meteo.com/v1/search?name=New+York&language=en&format=json')
  .then(response => response.json())
  .then(data => {
    console.log(JSON.stringify(data));
  });
