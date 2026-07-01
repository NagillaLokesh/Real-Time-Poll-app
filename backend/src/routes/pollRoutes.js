const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createPoll,
  getPolls,
  votePoll,
  updatePoll,
  deletePoll,
  addComment,
deleteComment,
} = require("../controllers/pollController");

router.get("/", getPolls);

router.post("/", auth, createPoll);

router.post("/:id/vote", votePoll);

router.put("/:id", auth, updatePoll);

router.delete("/:id", auth, deletePoll);

router.post("/:id/comment",auth,addComment);

router.delete("/:pollId/comment/:commentId",auth,deleteComment);

module.exports = router;