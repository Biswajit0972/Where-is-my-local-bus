export const stations = [
    {id: "ST01", name: "Ghatal", lat: 22.662, lng: 87.737},
    {id: "ST02", name: "Daspur", lat: 22.604, lng: 87.717},
    {id: "ST03", name: "Sultan Nagar", lat: 22.527, lng: 87.690},
    {id: "ST04", name: "Goura", lat: 22.451, lng: 87.690},
    {id: "ST05", name: "Panskura", lat: 22.420, lng: 87.741},
    {id: "ST06", name: "Mecheda", lat: 22.407, lng: 87.862},
    {id: "ST07", name: "Tamluk", lat: 22.300, lng: 87.925},
    {id: "ST08", name: "Nandakumar", lat: 22.180, lng: 87.927},
    {id: "ST09", name: "Haldia", lat: 22.066, lng: 88.069},
    {id: "ST10", name: "Kolaghat", lat: 22.432, lng: 87.873},
    {id: "ST11", name: "Bagnan", lat: 22.467, lng: 87.970},
    {id: "ST12", name: "Uluberia", lat: 22.474, lng: 88.093},
    {id: "ST13", name: "Howrah", lat: 22.595, lng: 88.310}
];

export const buses = [
    {
        id: "BUS01",
        number: "42A",
        name: "Ghatal Express",
        type: "NON_AC",
        live: true,
        route: [
            {stationId: "ST01", sequence: 1, arrival: "08:00", departure: "08:00"},
            {stationId: "ST02", sequence: 2, arrival: "08:15", departure: "08:17"},
            {stationId: "ST03", sequence: 3, arrival: "08:25", departure: "08:27"},
            {stationId: "ST04", sequence: 4, arrival: "08:35", departure: "08:37"},
            {stationId: "ST05", sequence: 5, arrival: "08:50", departure: "08:50"}
        ]
    },

    {
        id: "BUS02",
        number: "45B",
        name: "Panskura Local",
        type: "NON_AC",
        live: true,
        route: [
            {stationId: "ST05", sequence: 1, arrival: "09:00", departure: "09:00"},
            {stationId: "ST06", sequence: 2, arrival: "09:15", departure: "09:17"},
            {stationId: "ST07", sequence: 3, arrival: "09:35", departure: "09:35"}
        ]
    },

    {
        id: "BUS03",
        number: "52C",
        name: "Haldia Express",
        type: "AC",
        live: true,
        route: [
            {stationId: "ST01", sequence: 1, arrival: "07:00", departure: "07:00"},
            {stationId: "ST02", sequence: 2, arrival: "07:15", departure: "07:17"},
            {stationId: "ST05", sequence: 3, arrival: "07:45", departure: "07:47"},
            {stationId: "ST06", sequence: 4, arrival: "08:00", departure: "08:02"},
            {stationId: "ST08", sequence: 5, arrival: "08:25", departure: "08:27"},
            {stationId: "ST09", sequence: 6, arrival: "08:50", departure: "08:50"}
        ]
    },

    {
        id: "BUS04",
        number: "60D",
        name: "Howrah Express",
        type: "NON_AC",
        live: false,
        route: [
            {stationId: "ST01", sequence: 1, arrival: "06:30", departure: "06:30"},
            {stationId: "ST02", sequence: 2, arrival: "06:45", departure: "06:47"},
            {stationId: "ST05", sequence: 3, arrival: "07:15", departure: "07:17"},
            {stationId: "ST10", sequence: 4, arrival: "07:30", departure: "07:32"},
            {stationId: "ST11", sequence: 5, arrival: "07:50", departure: "07:52"},
            {stationId: "ST12", sequence: 6, arrival: "08:10", departure: "08:12"},
            {stationId: "ST13", sequence: 7, arrival: "08:45", departure: "08:45"}
        ]
    }
];
