"use client";

import { getUser, updateUser, deleteUser } from "@/lib/api";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function UserPage() {
  const params = useParams();
  const router = useRouter();

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [user, setUser] = useState({ name: "", email: "" });
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!id) return;
    getUser(id).then(data => {
      setUser(data);
      setFormData(data);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    await updateUser(id, formData);
    setUser(formData);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await deleteUser(id);
    router.push("/users");
  };

  return (
    <div className="container">
      <h1>{user.name}</h1>
      <h5>{user.email}</h5>

      <div className="action-buttons">
        <button className="btn btn-danger" onClick={handleDelete}>Delete User</button>
        <button className="btn" onClick={() => setIsEditing(!isEditing)}>
          {isEditing ? "Cancel Update" : "Update User"}
        </button>
      </div>

      {isEditing && (
        <div className="form-container">
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input name="email" value={formData.email} onChange={handleChange} />
          </div>
          <button className="btn" onClick={handleUpdate} style={{ marginTop: '1rem' }}>Save Changes</button>
        </div>
      )}
    </div>
  );
}