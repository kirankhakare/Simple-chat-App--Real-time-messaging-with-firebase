import { useState, useEffect } from "react";
import Chat from "./components/Chat";
import Sidebar from "./components/Sidebar";

function App() {
  const [currentUser, setCurrentUser] = useState("user1");
  const [chatUser, setChatUser] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // 📱 Responsive detect
  useEffect(() => {
    const handleResize = () =>
      setIsMobile(window.innerWidth < 768);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔄 Toggle user
  const toggleUser = () => {
    setCurrentUser((prev) =>
      prev === "user1" ? "user2" : "user1"
    );
    setChatUser(null); // reset chat on switch
  };

  return (
    <div style={styles.container}>
      
      {/* 🔝 Top Bar */}
      <div style={styles.topBar}>
        <div style={styles.userInfo}>
          👤 {currentUser.toUpperCase()}
        </div>

        <button onClick={toggleUser} style={styles.switchBtn}>
          Switch User
        </button>
      </div>

      {/* 📱 Layout */}
      <div style={styles.main}>
        
        {/* Sidebar */}
        {(!isMobile || !chatUser) && (
          <Sidebar
            currentUser={currentUser}
            setChatUser={setChatUser}
          />
        )}

        {/* Chat */}
        {(!isMobile || chatUser) && (
          <Chat
            currentUser={currentUser}
            chatUser={chatUser}
            setChatUser={setChatUser}
          />
        )}
      </div>
    </div>
  );
}

export default App;

// 🎨 Styles
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  topBar: {
    padding: "10px 15px",
    background: "#075E54",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  userInfo: {
    fontWeight: "bold",
    fontSize: "14px",
  },

  switchBtn: {
    background: "#25D366",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    color: "#fff",
    cursor: "pointer",
    fontSize: "12px",
  },

  main: {
    flex: 1,
    display: "flex",
  },
};