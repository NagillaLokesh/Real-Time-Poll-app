import { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../socket";

const Dashboard = () => {
  const [stats, setStats] =
    useState({
      totalPolls: 0,
      totalVotes: 0,
      mostPopularPoll: "",
    });

  const fetchStats =
    async () => {
      try {
        const res =
          await API.get(
            "/dashboard"
          );

        setStats(
          res.data
        );
      } catch (err) {
        console.log(err);
      }
    };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom:
          "30px",
      }}
    >
      <div
        style={{
          background:
            "#3498db",
          color: "white",
          padding:
            "20px",
          borderRadius:
            "10px",
        }}
      >
        <h2>
          Total Polls
        </h2>
        <h1>
          {
            stats.totalPolls
          }
        </h1>
      </div>

      <div
        style={{
          background:
            "#2ecc71",
          color: "white",
          padding:
            "20px",
          borderRadius:
            "10px",
        }}
      >
        <h2>
          Total Votes
        </h2>
        <h1>
          {
            stats.totalVotes
          }
        </h1>
      </div>

      <div
        style={{
          background:
            "#e67e22",
          color: "white",
          padding:
            "20px",
          borderRadius:
            "10px",
        }}
      >
        <h2>
          Most Popular
        </h2>

        <p>
          {
            stats.mostPopularPoll
          }
        </p>
      </div>
    </div>
  );
};

export default Dashboard;