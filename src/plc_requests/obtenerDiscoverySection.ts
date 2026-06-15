import axios from "axios";

export const getDiscoverySection = async (
    token: string,
    genres: string[],
    desiredSongs: number
) => {

    try {
        const response = await axios.get(
            "https://api.songtools.io/data/pc/playlists/getdiscoverypromotions-v2",
            {
                params: {
                    compress: true
                },
                headers: {
                    "accept": "*/*",
                    "accept-encoding": "gzip, deflate, br, zstd",
                    "accept-language": "en-US,en;q=0.9,es;q=0.8",
                    "content-type": "application/json",

                    "origin": "https://www.songtools.io",
                    "referer": "https://www.songtools.io/",

                    "sec-ch-ua": `"Google Chrome";v="147", "Not.A/Brand";v="8", "Chromium";v="147"`,
                    "sec-ch-ua-mobile": "?0",
                    "sec-ch-ua-platform": `"Windows"`,

                    "sec-fetch-dest": "empty",
                    "sec-fetch-mode": "cors",
                    "sec-fetch-site": "same-site",

                    "user-agent":
                        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36",

                    "x-app-key": "7945643DACBA4335B27300796E8C392A",
                    "x-auth-token": token
                }
            }
        );

        let data = response.data;

        // filtrar por géneros
        data = data.filter((song: any) =>
            genres.includes(song.MainGenres)
        );

        for (let i = data.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [data[i], data[j]] = [data[j], data[i]];
        }

        data = data.slice(0, desiredSongs);

        return data;

    } catch (error: any) {
        console.error("❌ Error en request");

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }

        throw error;
    }
};