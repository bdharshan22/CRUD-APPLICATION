//LOAD PACKAGES
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

//CREATE EXPRESS APP
const app = express();
app.use(express.json());
app.use(cors());

const db = mongoose.connection;
mongoose.connect("mongodb://127.0.0.1:27017/bit");

db.on("error", (err) => {
    console.error("MongoDB connection error:", err);
});

db.once("open", () => {
    console.log("MongoDB Connected");
});

const person = mongoose.model("Person", new mongoose.Schema({
    name: String, 
    age: Number,
    email:String,
    department: String,
    phone: String,
    address: String,
    dob: Date
}), "students");

// GET all people
app.get("/", async (_req, res) => {
    try {
        const people = await person.find().sort({name: 1});
        console.log("Returning people data:", people);
        res.json(people);
    } catch (e) {
        console.error("Error fetching people:", e.message);
        res.status(500).json({error: e.message});
    }
});

// CREATE Route - Single endpoint for creating person
app.post("/", async (req, res) => {
    try {
        const newPerson = await person.create({
            name: req.body.name,
            age: Number(req.body.age),
            email: req.body.email,
            department: req.body.department,
            phone: req.body.phone || "", // Handle missing phone
            address: req.body.address || "", // Handle missing address
            dob: req.body.dob
        });
        console.log("Created new person:", newPerson);
        res.status(201).json(newPerson);
    } catch (e) {
        console.error("Error creating person:", e.message);
        res.status(400).json({error: e.message});
    }
});

// UPDATE Route - Update a person by ID
app.put("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }

        // Validate dob if provided
        if (req.body.dob && isNaN(Date.parse(req.body.dob))) {
            return res.status(400).json({ error: "Invalid date of birth" });
        }

        const updatedPerson = await person.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                age: Number(req.body.age),
                email: req.body.email,
                department: req.body.department,
                phone: req.body.phone || "", // Handle missing phone
                address: req.body.address || "", // Handle missing address
                dob: req.body.dob
            },
            { new: true, runValidators: true }
        );

        if (!updatedPerson) {
            return res.status(404).json({ error: "Person not found" });
        }

        console.log("Updated person:", updatedPerson);
        res.json(updatedPerson);
    } catch (e) {
        console.error("Error updating person:", e.message);
        res.status(400).json({ error: e.message });
    }
});

// DELETE Route - Delete a person by ID
app.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }

        const deletedPerson = await person.findByIdAndDelete(req.params.id);

        if (!deletedPerson) {
            return res.status(404).json({ error: "Person not found" });
        }

        console.log("Deleted person:", deletedPerson);
        res.json({ message: "Person deleted successfully" });
    } catch (e) {
        console.error("Error deleting person:", e.message);
        res.status(500).json({ error: e.message });
    }
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// General error handling middleware
app.use((err, _req, res, _next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

const PORT = 4001;
app.listen(PORT, () => console.log("Server running in http://localhost:4001"));
