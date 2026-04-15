const users = ["user1", "user2"];

function Sidebar({ currentUser, setChatUser }) {
  return (
    <div style={styles.sidebar}>
      <div style={styles.header}>Chats</div>

      {users
        .filter((u) => u !== currentUser)
        .map((user) => (
          <div
            key={user}
            style={styles.user}
            onClick={() => setChatUser(user)}
          >
            {user}
          </div>
        ))}
    </div>
  );
}

export default Sidebar;

const styles = {
  sidebar: {
    width: "30%",
    borderRight: "1px solid #ccc",
  },
  header: {
    padding: "10px",
    background: "#075E54",
    color: "#fff",
  },
  user: {
    padding: "10px",
    cursor: "pointer",
  },
};