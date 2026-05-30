const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/translate", async (req, res) => {
    try {
        const { text, source, target } = req.body;

        const response = await axios.post(
            "https://libretranslate.de/translate",
            {
                q: text,
                source: source,
                target: target,
                format: "text"
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        res.json({
            translatedText: response.data.translatedText
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            error: "Translation failed"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
