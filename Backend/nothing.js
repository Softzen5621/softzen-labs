// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // MongoDB Connect
// mongoose.connect("mongodb+srv://hellolucky0808_db_user:06qRWWsKshF3CarW@cluster0.jriztgx.mongodb.net/?appName=Cluster0")
// .then(() => console.log("MongoDB Connected"))
// .catch(err => console.log(err));

// // Schema
// const LeadSchema = new mongoose.Schema({
//     name: String,
//     email: String,
//     phone: String,
//     company: String,
//     service: String,
//     message: String,
//     timestamp: String
// });

// const Lead = mongoose.model("Lead", LeadSchema);

// // API - Save Lead
// app.post("/api/leads", async (req, res) => {
//     try {
//         const newLead = new Lead(req.body);
//         await newLead.save();
//         res.json({ success: true });
//     } catch (err) {
//         res.status(500).json({ error: err });
//     }
// });

// // API - Get Leads
// app.get("/api/leads", async (req, res) => {
//     const leads = await Lead.find().sort({ _id: -1 });
//     res.json(leads);
// });

// // Server start
// app.listen(5000, () => console.log("Server running on port 5000"));