import { setOptions, importLibrary } from "@googlemaps/js-api-loader";

setOptions({
    key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    v: "weekly",
});

export  async function getLocationName(lat, lng) {
    try {
        const { Geocoder } = await importLibrary("geocoding");

        const geocoder = new Geocoder();

        const response = await geocoder.geocode({
            location: { lat, lng },
        });
        return response.results[0]?.formatted_address ?? "Location not found";

    } catch (error) {
        console.error("Geocoding error:", error);
        return "Unable to fetch address";
    }
}


export function getLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject({
                status: false,
                message: "Geolocation is not supported by this browser"
            });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude, accuracy } = position.coords;

                resolve({
                    status: true,
                    lat: latitude,
                    lng: longitude,
                    accuracy
                });
            },
            (error) => {
                let message = "";

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        message = "User denied location permission";
                        break;

                    case error.POSITION_UNAVAILABLE:
                        message = "Location information is unavailable";
                        break;

                    case error.TIMEOUT:
                        message = "Location request timed out";
                        break;

                    default:
                        message = "An unknown error occurred";
                }

                reject({
                    status: false,
                    message
                });
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}


