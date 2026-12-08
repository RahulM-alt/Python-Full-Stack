import Navbar from "./Navbar";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <main className="dashboard">
        <h1>Dashboard</h1>
        <p>Welcome to your dashboard.</p>

        <div className="cards">
          <div className="card">
            <h3>Profile</h3>
            <p>Manage your account details.</p>
          </div>

          <div className="card">
            <h3>Tasks</h3>
            <p>You have 0 pending tasks.</p>
          </div>

          <div className="card">
            <h3>Settings</h3>
            <p>Update your preferences.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;