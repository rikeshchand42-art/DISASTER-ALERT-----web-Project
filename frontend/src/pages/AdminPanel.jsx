import { useCallback, useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Select from "../components/ui/Select";
import AlertBanner from "../components/ui/AlertBanner";
import { useAuth } from "../context/authStore";
import {
  fetchUsers,
  updateUserRole,
  updateUserStatus,
} from "../services/userService";

const ROLE_OPTIONS = [
  { value: "user", label: "User (Citizen)" },
  { value: "responder", label: "Responder" },
  { value: "admin", label: "Admin" },
];

const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "suspended", label: "Suspended" },
];

export default function AdminPanel() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      const data = await fetchUsers();
      setUsers(data.users || []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchUsers()
      .then((data) => {
        if (active) {
          setUsers(data.users || []);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleRoleChange(targetUser, role) {
    setError("");
    setFeedback("");
    try {
      await updateUserRole(targetUser.id, role);
      setFeedback(`Updated ${targetUser.name}'s role to ${role}.`);
      await loadUsers();
    } catch (err) {
      setError(err.message || "Failed to update role.");
    }
  }

  async function handleStatusChange(targetUser, status) {
    setError("");
    setFeedback("");
    try {
      await updateUserStatus(targetUser.id, status);
      setFeedback(`Updated ${targetUser.name}'s status to ${status}.`);
      await loadUsers();
    } catch (err) {
      setError(err.message || "Failed to update status.");
    }
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <Badge tone="critical">Admin Console &middot; RBAC</Badge>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
          User &amp; Role Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Assign Citizen, Responder, or Admin roles and manage account status
          across the DisasterAlert network.
        </p>

        {feedback && (
          <div className="mt-4">
            <AlertBanner variant="success" title="Updated">
              {feedback}
            </AlertBanner>
          </div>
        )}
        {error && (
          <div className="mt-4">
            <AlertBanner variant="error" title="Error">
              {error}
            </AlertBanner>
          </div>
        )}

        <Card className="mt-6 overflow-x-auto">
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Loading registered users...
            </p>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Location</th>
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => {
                  const isSelf = currentUser && u.id === currentUser.id;
                  return (
                    <tr key={u.id}>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        {u.name}
                        {isSelf && (
                          <span className="ml-2 text-xs text-slate-400">(You)</span>
                        )}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">{u.email}</td>
                      <td className="py-3 pr-4 text-slate-600">
                        {u.location || "—"}
                      </td>
                      <td className="py-3 pr-4">
                        <Select
                          id={`role-${u.id}`}
                          aria-label={`Role for ${u.name}`}
                          value={u.role}
                          disabled={isSelf}
                          onChange={(e) => handleRoleChange(u, e.target.value)}
                          options={ROLE_OPTIONS}
                        />
                      </td>
                      <td className="py-3">
                        <Select
                          id={`status-${u.id}`}
                          aria-label={`Status for ${u.name}`}
                          value={u.status}
                          disabled={isSelf}
                          onChange={(e) => handleStatusChange(u, e.target.value)}
                          options={STATUS_OPTIONS}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Card>
      </Container>
    </section>
  );
}
