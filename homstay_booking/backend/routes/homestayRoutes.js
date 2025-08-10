const express = require("express");
const router = express.Router();
const Homestay = require("../models/Homestay");

// Create new homestay
router.post("/", async (req, res) => {
    try {
        const homestay = new Homestay(req.body);
        await homestay.save();
        res.status(201).json(homestay);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
});

// Get all homestays
router.get("/", async (req, res) => {
    try {
        const homestays = await Homestay.find();
        res.status(200).json(homestays);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get a single homestay by ID
router.get("/:id", async (req, res) => {
    try {
        const homestay = await Homestay.findById(req.params.id);
        if (!homestay) return res.status(404).json({ message: "Homestay not found" });
        res.status(200).json(homestay);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Update a homestay
router.put("/:id", async (req, res) => {
    try {
        const homestay = await Homestay.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!homestay) return res.status(404).json({ message: "Homestay not found" });
        res.status(200).json(homestay);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete a homestay
router.delete("/:id", async (req, res) => {
    try {
        const homestay = await Homestay.findByIdAndDelete(req.params.id);
        if (!homestay) return res.status(404).json({ message: "Homestay not found" });
        res.json({ message: "Homestay deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
