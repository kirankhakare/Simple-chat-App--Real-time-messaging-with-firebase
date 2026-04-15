function Message({ msg, currentUser }) {
  const isMe = msg.senderId === currentUser;

  const time =
    msg.createdAt?.seconds &&
    new Date(msg.createdAt.seconds * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isMe ? "flex-end" : "flex-start",
        padding: "2px 10px",
      }}
    >
      <div
        style={{
          ...styles.bubble,
          background: isMe ? "#DCF8C6" : "#fff",
          alignSelf: isMe ? "flex-end" : "flex-start",
        }}
      >
        {/* 💬 Text */}
        <div style={styles.text}>{msg.text}</div>

        {/* ⏰ Time + Tick */}
        <div style={styles.footer}>
          <span>{time}</span>

          {isMe && (
            <span
              style={{
                ...styles.tick,
                color: msg.seen ? "#4fc3f7" : "#999",
              }}
            >
              ✔✔
            </span>
          )}
        </div>

        {/* 🔺 Bubble Tail */}
        <div
          style={{
            ...styles.tail,
            borderRight: isMe ? "none" : "10px solid #fff",
            borderLeft: isMe ? "10px solid #DCF8C6" : "none",
            right: isMe ? "-10px" : "auto",
            left: isMe ? "auto" : "-10px",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Message;

// 🎨 Styles
const styles = {
  bubble: {
    maxWidth: "75%", // 📱 mobile friendly
    padding: "8px 10px",
    borderRadius: "10px",
    position: "relative",
    boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
    wordWrap: "break-word",
  },

  text: {
    fontSize: "14px",
  },

  footer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    fontSize: "11px",
    color: "#555",
    marginTop: "4px",
    gap: "4px",
  },

  tick: {
    fontSize: "12px",
  },

  tail: {
    position: "absolute",
    bottom: "0px",
    width: "0",
    height: "0",
    borderTop: "10px solid transparent",
  },
};