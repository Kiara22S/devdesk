// Only allow the documented issue status transitions.
const canChangeStatus = (current, next) =>
    current === next ||
    (current === "open" && next === "in-progress") ||
    (current === "in-progress" && next === "resolved") ||
    (current === "resolved" && next === "open");

module.exports = { canChangeStatus };
