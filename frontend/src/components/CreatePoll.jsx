import { useState } from "react";
import API from "../services/api";
import socket from "../socket";

const CreatePoll = () => {
  const [question, setQuestion] = useState("");
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [category, setCategory] = useState("General");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/polls", {
        question,
        category,
        options: [
          {
            text: option1,
          },
          {
            text: option2,
          },
        ],
      });

      console.log(res.data);

      alert("Poll Created Successfully");

      setQuestion("");
      setOption1("");
      setOption2("");
      setCategory("General");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to create poll"
      );
    }
  };

  return (
    <div className="create-poll-container">
      <h2>Create New Poll</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Poll Question"
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Option 1"
          value={option1}
          onChange={(e) =>
            setOption1(e.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Option 2"
          value={option2}
          onChange={(e) =>
            setOption2(e.target.value)
          }
          required
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="General">
            General
          </option>

          <option value="Sports">
            Sports
          </option>

          <option value="Technology">
            Technology
          </option>

          <option value="Politics">
            Politics
          </option>

          <option value="Movies">
            Movies
          </option>

          <option value="Education">
            Education
          </option>
        </select>

        <button type="submit">
          Create Poll
        </button>
      </form>
    </div>
  );
};

export default CreatePoll;