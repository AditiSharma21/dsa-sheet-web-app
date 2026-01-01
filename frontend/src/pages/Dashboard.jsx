function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>DSA Sheet Web App 🚀</h1>

      <button
        onClick={() => alert("Redirect to Cashfree (mock)")}
        style={{ marginTop: "20px", padding: "10px" }}
      >
        Upgrade to Premium
      </button>

      <hr />

      <p>DSA content will appear here</p>
    </div>
  );
}

export default Dashboard;
