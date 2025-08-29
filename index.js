const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json()); // Parse JSON requests

app.get("/", (req, res) => {
  res.send("API is running!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.post("/bfhl", (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({ is_success: false, message: "Invalid input" });
        }

        // Initialize arrays
        let odd_numbers = [];
        let even_numbers = [];
        let alphabets = [];
        let special_characters = [];
        let sum = 0;
        let concat_string = "";

        data.forEach(item => {
            if (!isNaN(item)) { // Number
                const num = parseInt(item);
                sum += num;
                if (num % 2 === 0) even_numbers.push(String(num));
                else odd_numbers.push(String(num));
            } else if (/^[a-zA-Z]+$/.test(item)) { // Alphabet string
                alphabets.push(item.toUpperCase());
                concat_string += item;
            } else { // Special character
                special_characters.push(item);
            }
        });

        // Reverse concat_string and alternate caps
        let reversed = concat_string.split("").reverse();
        let altCaps = reversed.map((ch, idx) => idx % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()).join("");

        // Construct response
        const response = {
            is_success: true,
            user_id: "john_doe_17091999",
            email: "john@xyz.com",
            roll_number: "ABCD123",
            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,
            sum: String(sum),
            concat_string: altCaps
        };

        res.status(200).json(response);

    } catch (error) {
        res.status(500).json({ is_success: false, message: error.message });
    }
});
