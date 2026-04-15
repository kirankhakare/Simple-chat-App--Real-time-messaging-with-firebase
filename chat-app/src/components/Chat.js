import { useState, useEffect, useRef } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import Message from "./Message";

function Chat({ currentUser, chatUser, setChatUser }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef();

  const chatId =
    chatUser && [currentUser, chatUser].sort().join("_");

  // real-time messages
useEffect(() => {
  if (!chatUser) return;

  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt")
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    setMessages(snapshot.docs.map((doc) => doc.data()));
  });

  return () => unsubscribe();
}, [chatUser, chatId]); // ✅ FIX

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    await addDoc(collection(db, "chats", chatId, "messages"), {
      text: message,
      senderId: currentUser,
      createdAt: serverTimestamp(),
    });

    setMessage("");
  };

  if (!chatUser) {
    return <div style={styles.empty}>Select chat</div>;
  }

  return (
    <div style={styles.container}>
      {/* header */}
      <div style={styles.header}>
        <button onClick={() => setChatUser(null)} style={styles.back}>
          ⬅
        </button>
        <h4>{chatUser}</h4>
      </div>

      {/* messages */}
      <div style={styles.messages}>
        {messages.map((m, i) => (
          <Message key={i} msg={m} currentUser={currentUser} />
        ))}
        <div ref={bottomRef}></div>
      </div>

      {/* input */}
      <div style={styles.inputBox}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.btn}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;

const styles = {
  container: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    height: "100vh",
  },
  header: {
    display: "flex",
    alignItems: "center",
    padding: "10px",
    background: "#075E54",
    color: "#fff",
  },
  back: {
    marginRight: "10px",
    background: "none",
    border: "none",
    color: "#fff",
    fontSize: "18px",
  },
  messages: {
  flex: 1,
  overflowY: "auto",
  padding: "10px",
  backgroundColor: "#efeae2", // WhatsApp background
},
  inputBox: {
    display: "flex",
    padding: "10px",
    background: "#eee",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  btn: {
    marginLeft: "10px",
  },
  empty: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};