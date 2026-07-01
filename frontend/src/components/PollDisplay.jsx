import { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../socket";

const PollDisplay = () => {
  const [polls, setPolls] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchPolls = async () => {
    try {
      const res = await API.get("/polls");
      setPolls(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPolls();

    socket.on("newPoll", (poll) => {
      setPolls((prev) => [poll, ...prev]);
    });

    socket.on("pollUpdated", (updatedPoll) => {
      setPolls((prev) =>
        prev.map((poll) =>
          poll._id === updatedPoll._id
            ? updatedPoll
            : poll
        )
      );
    });

    socket.on("pollDeleted", (pollId) => {
      setPolls((prev) =>
        prev.filter((poll) => poll._id !== pollId)
      );
    });

    socket.on("commentAdded", (updatedPoll) => {
      setPolls((prev) =>
        prev.map((p) =>
          p._id === updatedPoll._id
            ? updatedPoll
            : p
        )
      );
    });

    socket.on("commentDeleted", (updatedPoll) => {
      setPolls((prev) =>
        prev.map((p) =>
          p._id === updatedPoll._id
            ? updatedPoll
            : p
        )
      );
    });

    return () => {
      socket.off("newPoll");
      socket.off("pollUpdated");
      socket.off("pollDeleted");
      socket.off("commentAdded");
      socket.off("commentDeleted");
    };
  }, []);

  const votePoll = async (pollId, optionIndex) => {
    try {
      await API.post(`/polls/${pollId}/vote`, {
        optionIndex,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const editPoll = (poll) => {
    setEditingId(poll._id);
    setQuestion(poll.question);
    setOptions([...poll.options]);
  };

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index].text = value;
    setOptions(updated);
  };

  const saveChanges = async () => {
    try {
      await API.put(`/polls/${editingId}`, {
        question,
        options,
      });

      setEditingId(null);
      fetchPolls();
    } catch (err) {
      console.log(err);
    }
  };

  const deletePoll = async (pollId) => {
    try {
      await API.delete(`/polls/${pollId}`);
      fetchPolls();
    } catch (err) {
      console.log(err);
    }
  };

  const addComment = async (pollId) => {
    try {
      await API.post(`/polls/${pollId}/comment`, {
        text: commentText,
      });

      setCommentText("");
    } catch (err) {
      console.log(err);
    }
  };

  const filteredPolls = polls.filter((poll) => {
    const matchesSearch = poll.question
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      poll.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const trendingPoll =
    polls.length > 0
      ? polls.reduce((max, poll) => {
          const votes = poll.options.reduce(
            (sum, o) => sum + o.votes,
            0
          );

          const maxVotes = max.options
            ? max.options.reduce(
                (sum, o) => sum + o.votes,
                0
              )
            : 0;

          return votes > maxVotes
            ? poll
            : max;
        })
      : null;

  return (
    <div style={{ width: "80%", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>
        All Polls
      </h1>

      <input
        type="text"
        placeholder="Search Poll..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={selectedCategory}
        onChange={(e) =>
          setSelectedCategory(
            e.target.value
          )
        }
      >
        <option>All</option>
        <option>Sports</option>
        <option>Technology</option>
        <option>Politics</option>
        <option>Movies</option>
        <option>Education</option>
      </select>

      {trendingPoll?.question && (
        <div
          style={{
            padding: "10px",
            background: "#ffeeba",
            margin: "20px 0",
          }}
        >
          🔥 Trending Poll:
          <strong>
            {" "}
            {trendingPoll.question}
          </strong>
        </div>
      )}

      {filteredPolls.map((poll) => {
        const totalVotes =
          poll.options.reduce(
            (sum, option) =>
              sum + option.votes,
            0
          );

        return (
         <div
          key={poll._id}
          className="poll-card"
        >
            {editingId === poll._id ? (
              <div>
                <input
                  value={question}
                  onChange={(e) =>
                    setQuestion(
                      e.target.value
                    )
                  }
                />

                {options.map(
                  (option, index) => (
                    <input
                      key={index}
                      value={option.text}
                      onChange={(e) =>
                        handleOptionChange(
                          index,
                          e.target.value
                        )
                      }
                    />
                  )
                )}

                <button
                  onClick={saveChanges}
                >
                  Save
                </button>
              </div>
            ) : (
              <h2>{poll.question}</h2>
            )}

            <p>
              Created By:
              {" "}
              {poll.createdBy?.name ||
                "User"}
            </p>

            <p>
              Total Votes:
              {" "}
              {totalVotes}
            </p>

            {poll.options.map(
              (option, index) => {
                const percentage =
                  totalVotes === 0
                    ? 0
                    : (
                        (option.votes /
                          totalVotes) *
                        100
                      ).toFixed(1);

                return (
                  <div key={index}>
                    <button
                      onClick={() =>
                        votePoll(
                          poll._id,
                          index
                        )
                      }
                    >
                      {option.text}
                    </button>

                    {" "}
                    {option.votes}
                    {" "}votes (
                    {percentage}%)

                  <div className="progress">
                        <div
                          className="progress-fill"
                          style={{ width: `${percentage}%` }}
                        />
                      <div
                        style={{
                          width:
                            `${percentage}%`,
                          height:
                            "100%",
                          background:
                            "green",
                        }}
                      />
                    </div>
                  </div>
                );
              }
            )}

            <h4>Comments</h4>

            <input
              type="text"
              placeholder="Write comment..."
              value={commentText}
              onChange={(e) =>
                setCommentText(
                  e.target.value
                )
              }
            />

            <button
              onClick={() =>
                addComment(
                  poll._id
                )
              }
            >
              Add Comment
            </button>

            {poll.comments &&
              poll.comments.map(
                (comment) => (
                  <div
                    key={
                      comment._id
                    }
                  >
                    
                    <strong>
                      {comment.username ||
                        "User"}
                    </strong>

                    <p>
                      {comment.text}
                    </p>

                    <small>
                      {new Date(
                        comment.createdAt
                      ).toLocaleString()}
                    </small>
                  </div>
                )
              )}

            {user && (
              <div>
                <button
                  onClick={() =>
                    editPoll(poll)
                  }
                >
                  Edit Poll
                </button>

                <button
                  onClick={() =>
                    deletePoll(
                      poll._id
                    )
                  }
                >
                  Delete Poll
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PollDisplay;