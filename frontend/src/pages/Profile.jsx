import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import AlertBanner from "../components/ui/AlertBanner";
import { useAuth } from "../context/authStore";
import { changePassword, updateProfile } from "../services/authService";
import {
  validateChangePassword,
  validateProfileUpdate,
} from "../utils/validators";

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    location: user?.location || "",
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileStatus, setProfileStatus] = useState({ type: "", message: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [pwErrors, setPwErrors] = useState({});
  const [pwStatus, setPwStatus] = useState({ type: "", message: "" });
  const [savingPw, setSavingPw] = useState(false);

  async function handleProfileSubmit(event) {
    event.preventDefault();
    const errs = validateProfileUpdate(profileForm);
    setProfileErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSavingProfile(true);
    setProfileStatus({ type: "", message: "" });
    try {
      await updateProfile({
        name: profileForm.name.trim(),
        phone: profileForm.phone.trim() || null,
        location: profileForm.location.trim(),
      });
      if (refreshUser) await refreshUser();
      setProfileStatus({
        type: "success",
        message: "Profile details updated successfully.",
      });
    } catch (err) {
      setProfileStatus({
        type: "error",
        message: err.message || "Failed to update profile.",
      });
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    const errs = validateChangePassword(pwForm);
    setPwErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSavingPw(true);
    setPwStatus({ type: "", message: "" });
    try {
      await changePassword({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwForm({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
      setPwStatus({
        type: "success",
        message: "Password changed successfully.",
      });
    } catch (err) {
      setPwStatus({
        type: "error",
        message: err.message || "Failed to change password.",
      });
    } finally {
      setSavingPw(false);
    }
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container className="max-w-4xl">
        <Badge tone="safe">Account Settings</Badge>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy-900">
          Profile &amp; Security
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Keep your district, contact number, and password up to date for
          emergency notifications.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-lg font-bold text-navy-900">Personal Details</h2>
            <form
              onSubmit={handleProfileSubmit}
              noValidate
              className="mt-4 flex flex-col gap-4"
            >
              {profileStatus.message && (
                <AlertBanner variant={profileStatus.type}>
                  {profileStatus.message}
                </AlertBanner>
              )}
              <Input
                id="profile-name"
                label="Full name"
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, name: e.target.value }))
                }
                error={profileErrors.name}
              />
              <Input
                id="profile-phone"
                label="Phone"
                value={profileForm.phone}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, phone: e.target.value }))
                }
                error={profileErrors.phone}
              />
              <Input
                id="profile-location"
                label="District / City"
                value={profileForm.location}
                onChange={(e) =>
                  setProfileForm((p) => ({ ...p, location: e.target.value }))
                }
                error={profileErrors.location}
              />
              <Button type="submit" disabled={savingProfile}>
                {savingProfile ? "Saving..." : "Save Profile"}
              </Button>
            </form>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-navy-900">Change Password</h2>
            <form
              onSubmit={handlePasswordSubmit}
              noValidate
              className="mt-4 flex flex-col gap-4"
            >
              {pwStatus.message && (
                <AlertBanner variant={pwStatus.type}>
                  {pwStatus.message}
                </AlertBanner>
              )}
              <PasswordInput
                id="currentPassword"
                label="Current password"
                value={pwForm.currentPassword}
                onChange={(e) =>
                  setPwForm((p) => ({ ...p, currentPassword: e.target.value }))
                }
                error={pwErrors.currentPassword}
              />
              <PasswordInput
                id="newPassword"
                label="New password"
                value={pwForm.newPassword}
                onChange={(e) =>
                  setPwForm((p) => ({ ...p, newPassword: e.target.value }))
                }
                error={pwErrors.newPassword}
              />
              <PasswordInput
                id="confirmNewPassword"
                label="Confirm new password"
                value={pwForm.confirmNewPassword}
                onChange={(e) =>
                  setPwForm((p) => ({
                    ...p,
                    confirmNewPassword: e.target.value,
                  }))
                }
                error={pwErrors.confirmNewPassword}
              />
              <Button type="submit" variant="secondary" disabled={savingPw}>
                {savingPw ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
