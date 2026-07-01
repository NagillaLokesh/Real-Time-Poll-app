const Poll = require("../models/Poll");

exports.getStats = async (req, res) => {
  try {
    const polls = await Poll.find();

    const totalPolls = polls.length;

    let totalVotes = 0;

    polls.forEach((poll) => {
      poll.options.forEach((option) => {
        totalVotes += option.votes;
      });
    });

    let mostPopularPoll = null;
    let maxVotes = 0;

    polls.forEach((poll) => {
      const pollVotes = poll.options.reduce(
        (sum, option) => sum + option.votes,
        0
      );

      if (pollVotes > maxVotes) {
        maxVotes = pollVotes;
        mostPopularPoll = poll.question;
      }
    });

    res.json({
      totalPolls,
      totalVotes,
      mostPopularPoll,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};