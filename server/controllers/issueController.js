const Issue = require("../models/Issue");

const validStatuses = ["open", "in-progress", "resolved"];
const validPriorities = ["low", "medium", "high"];

// Only allow the documented issue status transitions.
const canChangeStatus = (current, next) =>
    current === next ||
    (current === "open" && next === "in-progress") ||
    (current === "in-progress" && next === "resolved") ||
    (current === "resolved" && next === "open");

exports.createIssue = async (req, res) => {
    try {
        // New issues always start as "open", so the status rules can't be skipped.
        const issue = await Issue.create({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            assignee: req.body.assignee,
            dueDate: req.body.dueDate,
            history: [{
                action: "created",
                status: "open",
                priority: req.body.priority || "medium"
            }]
        });

        res.status(201).json(issue);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.listIssues = async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            if (!validStatuses.includes(req.query.status)) {
                return res.status(400).json({ message: "Invalid status filter" });
            }
            filter.status = req.query.status;
        }

        if (req.query.priority) {
            if (!validPriorities.includes(req.query.priority)) {
                return res.status(400).json({ message: "Invalid priority filter" });
            }
            filter.priority = req.query.priority;
        }

        const issues = await Issue.find(filter).sort({ createdAt: -1 });
        res.json(issues);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateIssue = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);
        if (!issue) {
            return res.status(404).json({ message: "Issue not found" });
        }

        if (req.body.status && !validStatuses.includes(req.body.status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        if (req.body.priority && !validPriorities.includes(req.body.priority)) {
            return res.status(400).json({ message: "Invalid priority" });
        }

        if (req.body.status && !canChangeStatus(issue.status, req.body.status)) {
            return res.status(400).json({
                message: `Status cannot change from ${issue.status} to ${req.body.status}`
            });
        }

        if (req.body.title !== undefined) issue.title = req.body.title;
        if (req.body.description !== undefined) issue.description = req.body.description;
        if (req.body.priority !== undefined) issue.priority = req.body.priority;
        if (req.body.status !== undefined) issue.status = req.body.status;
        if (req.body.assignee !== undefined) issue.assignee = req.body.assignee;
        if (req.body.dueDate !== undefined) issue.dueDate = req.body.dueDate;

        issue.history.push({
            action: "updated",
            status: issue.status,
            priority: issue.priority
        });

        await issue.save();
        res.json(issue);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteIssue = async (req, res) => {
    try {
        const issue = await Issue.findByIdAndDelete(req.params.id);
        if (!issue) {
            return res.status(404).json({ message: "Issue not found" });
        }

        res.json({ message: "Issue deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};