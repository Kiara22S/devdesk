const express = require("express");
const controller = require("../controllers/issueController");

const router = express.Router();

router.post("/", controller.createIssue);
router.get("/", controller.listIssues);
router.put("/:id", controller.updateIssue);
router.delete("/:id", controller.deleteIssue);

module.exports = router;
