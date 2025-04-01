const renderCards = require("./renderCards");
const axios = require ("axios");
const URL = "https://students-api.up.railway.app/movies";

(async () => {
    try {
        const response = await axios.get(URL);
        renderCards(response.data);
    } catch (error) {
        console.log("error en la petición", error);
    } finally {
        console.log("termino la ejecucion de todo"); 
    }
})()
