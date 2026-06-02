import React, { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";

export default function ContactMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const { data } = await api.get("/contact/all");
      setMessages(data);
    } catch (err) {
      toast.error("Failed to load messages");
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      await api.delete(`/contact/delete/${id}`);
      toast.success("Message deleted!");
      setMessages(messages.filter((msg) => msg.id !== id));
    } catch (err) {
      toast.error("Failed to delete message");
    }
  };

  return (
    <div className="contact-admin-container">
      <h2>Contact Messages</h2>

      {messages.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {messages.map((m, index) => (
              <tr key={m.id}>
                <td>{index + 1}</td>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>{m.message}</td>
                <td>{new Date(m.createdAt).toLocaleString()}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteMessage(m.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
