export const API_KEY = 'AIzaSyDpeRc95nfh1V9oMi19Z8ns_HGqE10YL1Y';

export const value_converter = (value) => {
    if (value >= 1000000) {
        return Math.floor(value/1000000)+"M";
    }
    else if (value >= 1000) {
        return Math.floor(value/1000)+"K";
    }
    else {
        return value;
    }
}