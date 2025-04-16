const renderCards = require("./renderCards");
const renderForm = require("./form");
const axios = require ("axios");
const URL = "http://localhost:3000/movies";

document.addEventListener("DOMContentLoaded", async () => {

    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "index.html" || currentPage === "") {

        try {
            const response = await axios.get(URL);
            renderCards(response.data);
        } catch (error) {
            console.log("error en la petición", error);
        } finally {
            console.log("termino la ejecucion de todo");
        }
    } else if (currentPage === "form.html") {
        
        renderForm();
    }
});