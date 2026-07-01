import { useEffect, useState } from "react";
import API from "../services/api";

const Profile = () => {
  const [polls, setPolls] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    if (user) {
      fetchPolls();
    }
  }, []);

  const fetchPolls = async () => {
    try {
      const res = await API.get("/polls");

      const mine = res.data.filter(
        (p) =>
          p.createdBy?._id === user.id
      );

      setPolls(mine);
    } catch (err) {
      console.log(err);
    }
  };

  if (!user) {
    return (
      <div>
        <h1>Profile</h1>
        <h2>Please login first.</h2>
      </div>
    );
  }

  return (
    <div>
      <h1>My Profile</h1>

      <h2>{user.name}</h2>

      <h3>My Polls</h3>

      {polls.map((poll) => (
        <div key={poll._id}>
          {poll.question}
        </div>
      ))}
    </div>
  );
};

export default Profile;