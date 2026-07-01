import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import socket from "../socket";

const PollChart = ({ options }) => {
  const totalVotes = options.reduce(
    (sum, option) => sum + option.votes,
    0
  );

  const data = options.map((option) => ({
    name: option.text,
    percentage:
      totalVotes === 0
        ? 0
        : ((option.votes / totalVotes) * 100).toFixed(1),
  }));

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis
            domain={[0, 100]}
            label={{
              value: "Percentage %",
              angle: -90,
              position: "insideLeft",
            }}
          />

          <Tooltip />

          <Bar
            dataKey="percentage"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PollChart;