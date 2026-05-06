import { useEffect, useState } from "react";


function useCurrencyInfo(currency) {
    const [data, setData] = useState({});
    useEffect(()=>{
        // Using a more reliable API endpoint
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
        .then((res) => res.json())
        .then((res) => {
            if (res && res.rates) {
                setData(res.rates);
            } else {
                console.error('Invalid API response:', res);
                // Fallback to a simple object with common currencies
                setData({
                    usd: 1,
                    inr: 83.5,
                    eur: 0.92,
                    gbp: 0.79,
                    jpy: 150.5,
                    cad: 1.35,
                    aud: 1.52,
                    chf: 0.87,
                    cny: 7.2,
                    nzd: 1.62
                });
            }
        })
        .catch((error) => {
            console.error('Error fetching currency data:', error);
            // Fallback to a simple object with common currencies
            setData({
                usd: 1,
                inr: 83.5,
                eur: 0.92,
                gbp: 0.79,
                jpy: 150.5,
                cad: 1.35,
                aud: 1.52,
                chf: 0.87,
                cny: 7.2,
                nzd: 1.62
            });
        });
    },[currency])

    return data;

 
}

export default useCurrencyInfo;