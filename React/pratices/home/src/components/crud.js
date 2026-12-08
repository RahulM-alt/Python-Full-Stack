import React, { useState } from "react";
import Navbar from "./Navbar";

function Crud() {
  const [items, setItems] = useState([
    { id: 1, name: "John", role: "Frontend Developer" },
    { id: 2, name: "David", role: "UI Designer" },
    { id: 3, name: "William", role: "Backend Developer" },
  ]);

  const [itemName, setItemName] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!itemName.trim()) return;

    if (editingId) {
      setItems(
        items.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: itemName.trim(),
                role: role.trim() || "Team Member",
              }
            : item
        )
      );
      setEditingId(null);
    } else {
      setItems([
        ...items,
        {
          id: Date.now(),
          name: itemName.trim(),
          role: role.trim() || "Team Member",
        },
      ]);
    }

    setItemName("");
    setRole("");
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setItemName(item.name);
    setRole(item.role);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setItemName("");
    setRole("");
  };

  return (
    <div>
      <Navbar />

      <main className="crud-page">
        <section className="crud-hero">
          <div>
            <p className="crud-eyebrow">TEAM MANAGEMENT</p>
            <h1>Manage your team</h1>
            <p>
              Add, search, update, and organize team members from one
              dashboard.
            </p>
          </div>

          <div className="team-count">
            <span>Total members</span>
            <strong>{items.length}</strong>
          </div>
        </section>

        <section className="crud-layout">
          <aside className="member-form-card">
            <div className="form-card-title">
              <div className="form-icon">{editingId ? "✎" : "+"}</div>
              <div>
                <h2>{editingId ? "Edit member" : "Add a member"}</h2>
                <p>
                  {editingId
                    ? "Update the selected member details."
                    : "Create a new member profile."}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="memberName">Full name</label>
              <input
                id="memberName"
                type="text"
                placeholder="e.g. Rahul Kumar"
                value={itemName}
                onChange={(event) => setItemName(event.target.value)}
              />

              <label htmlFor="memberRole">Role</label>
              <input
                id="memberRole"
                type="text"
                placeholder="e.g. React Developer"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              />

              <button className="primary-action" type="submit">
                {editingId ? "Save changes" : "Add member"}
              </button>

              {editingId && (
                <button
                  className="cancel-action"
                  type="button"
                  onClick={cancelEdit}
                >
                  Cancel editing
                </button>
              )}
            </form>
          </aside>

          <section className="members-card">
            <div className="members-header">
              <div>
                <h2>Team members</h2>
                <p>View and manage people in your workspace.</p>
              </div>

              <input
                className="search-input"
                type="search"
                placeholder="Search members..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <span className="member-badge">
                {filteredItems.length} result
                {filteredItems.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="table-wrap">
              <table className="members-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th className="actions-heading">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredItems.map((item, index) => (
                    <tr key={item.id}>
                      <td>
                        <div className="member-info">
                          <span className="avatar">
                            {item.name.charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <strong>{item.name}</strong>
                            <small>Member #{index + 1}</small>
                          </div>
                        </div>
                      </td>

                      <td>{item.role}</td>

                      <td>
                        <span className="status-pill">Active</span>
                      </td>

                      <td className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredItems.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>
                <h3>No members found</h3>
                <p>Try a different name or role.</p>
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default Crud;