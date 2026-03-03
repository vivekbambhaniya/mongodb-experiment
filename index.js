const mongoose = require("mongoose");

const Product = require("./models/Product");

mongoose.connect("mongodb+srv://meet:Meet%40123@cluster0.kjk3lwy.mongodb.net/experimentDB?retryWrites=true&w=majority")
.then(async () => {
    console.log("MongoDB Connected Successfully");

    try {
        const product = await Product.create({
            name: "Laptop",
            price: 60000,
            category: "Electronics"
        });

        console.log("Product Created:", product);

    } catch (error) {
        console.log("Create Error:", error);
    }

    mongoose.connection.close();
})
.catch(err => console.log("Connection Error:", err));