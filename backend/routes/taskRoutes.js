import express from "express";
import Task from "../models/Task.js";
import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", protect, async(req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

router.post("/", protect, authorize("admin"), async(req,res) => {
    const task = await Task.create(req.body);
    res.status(201).json(task);
})

router.put("/:id", protect, authorize("admin"), async(req,res) => {
    const updated = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new : true}
    );
    res.json(updated);
});

router.delete("/:id", protect, authorize("admin"), async(req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message: "Deleted Successfully"});
});

export default router;
