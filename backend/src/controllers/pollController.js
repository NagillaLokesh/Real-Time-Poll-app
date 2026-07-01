const Poll = require("../models/Poll");

// Create Poll
exports.createPoll = async (req, res) => {
  try {
    const { question, options } = req.body;

    const poll = await Poll.create({
      question,
      options: options.map((option) => ({
        text: option.text,
        votes: 0,
      })),
      createdBy: req.user.id,
    });

    req.io.emit("newPoll", poll);

    res.status(201).json(poll);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Polls
exports.getPolls = async (req, res) => {
  try {
    const polls = await Poll.find();
    res.json(polls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Vote Poll
exports.votePoll = async (req, res) => {
  try {
    const { optionIndex } = req.body;

    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({
        message: "Poll not found",
      });
    }

    poll.options[optionIndex].votes += 1;

    await poll.save();

    if (req.io) {
        req.io.emit("newPoll", poll);
      }

      if (req.io) {
        req.io.emit("pollUpdated", poll);
      }

      if (req.io) {
        req.io.emit("pollDeleted", poll._id);
      }

    res.json(poll);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Edit Poll
exports.updatePoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({
        message: "Poll not found",
      });
    }

    // Only creator can edit
    if (poll.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can edit only your polls",
      });
    }

    poll.question = req.body.question;

    poll.options = req.body.options.map((option) => ({
      text: option.text,
      votes: option.votes || 0,
    }));

    await poll.save();

    //req.io.emit("pollUpdated", poll);

    res.json(poll);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Poll
exports.deletePoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);

    if (!poll) {
      return res.status(404).json({
        message: "Poll not found",
      });
    }

    await poll.deleteOne();

    if (req.io) {
      req.io.emit("pollDeleted", poll._id);
    }

    res.json({
      message: "Poll deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

//comment box
exports.addComment = async (
req,
res
) => {
try {

const poll =
await Poll.findById(
req.params.id
);

if (!poll) {
return res.status(404).json({
message:
"Poll not found",
});
}

const comment = {
text: req.body.text,
user: req.user.id,
username:
req.user.name,
};

poll.comments.push(
comment
);

await poll.save();

const updatedPoll =
await Poll.findById(
poll._id
);

if (req.io) {
req.io.emit(
"commentAdded",
updatedPoll
);
}

res.json(updatedPoll);

}
catch (error) {

res.status(500).json({
message:
error.message,
});

}
};

//delete comment
exports.deleteComment =async (req,res) => {try {
const poll =
await Poll.findById(
req.params.pollId
);

const comment =
poll.comments.id(
req.params.commentId
);

if (!comment) {

return res.status(404)
.json({
message:
"Comment not found",
});

}

if (
comment.user.toString() !==
req.user.id
) {

return res.status(401)
.json({
message:
"Not authorized",
});

}

comment.deleteOne();

await poll.save();

if (req.io) {

req.io.emit(
"commentDeleted",
poll
);

}

res.json({
message:
"Comment deleted",
});

}
catch (error) {

res.status(500).json({
message:
error.message,
});

}
};
