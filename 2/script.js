
const locationElement = document.getElementById('location');


function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        locationElement.innerHTML = 'Geolocation is not supported by this browser.';
    }
}


function showPosition(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    locationElement.innerHTML = `Latitude: ${latitude}, Longitude: ${longitude}`;
}

// show error
function showError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            locationElement.innerHTML = 'User denied the request for Geolocation.';
            break;
        case error.POSITION_UNAVAILABLE:
            locationElement.innerHTML = 'Location information is unavailable.';
            break;
        case error.TIMEOUT:
            locationElement.innerHTML = 'The request to get user location timed out.';
            break;
        case error.UNKNOWN_ERROR:
            locationElement.innerHTML = 'An unknown error occurred.';
            break;
    }
}


window.onload = getLocation;