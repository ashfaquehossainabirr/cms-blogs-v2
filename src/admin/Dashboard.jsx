import { initialPosts } from "../data/posts.js";
import { users } from "../data/users.js";

function Dashboard() {
  const totalPosts = initialPosts.length;
  const totalViews = initialPosts.reduce((a, b) => a + b.views, 0);
  const totalUsers = users.length;

  return (
    <>
      <h1>Dashboard</h1>

      <div className="stats">
        <div className="card">Total Posts: {totalPosts}</div>
        <div className="card">Total Users: {totalUsers}</div>
        <div className="card">Total Views: {totalViews}</div>
      </div>
    </>
  );
}

export default Dashboard;