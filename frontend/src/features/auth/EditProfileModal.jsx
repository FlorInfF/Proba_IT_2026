import { useEffect, useState } from "react";
import personIcon from "../../assets/person_icon.svg";
import phoneIcon from "../../assets/phone_icon.svg";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import { apiRequest } from "../../services/api";
import { useAuth } from "./AuthContext";

export default function EditProfileModal({ isOpen, onClose }) {
  const { user, refreshUser } = useAuth();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
      setAvatarFile(null);
      setError("");
    }
  }, [isOpen, user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("phone", phone);
      if (avatarFile) formData.append("avatar", avatarFile);

      await apiRequest("/auth/me", {
        method: "PATCH",
        body: formData,
      });
      await refreshUser();
      onClose();
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <h2 className="mb-6 text-center text-xl font-bold">Edit Profile</h2>

      {error && (
        <div className="mb-4 rounded-lg bg-red-500/25 px-3 py-2 text-xs text-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          icon={personIcon}
          title="fullName"
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <Input
          icon={phoneIcon}
          title="phone"
          type="tel"
          placeholder="Telephone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label className="cursor-pointer rounded-xl border border-dashed border-white/40 px-4 py-3 text-center text-xs text-white/90 hover:bg-white/10">
          <span>{avatarFile ? avatarFile.name : "Upload profile photo (optional)"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>

        <div className="flex justify-center pt-2">
          <Button
            type="submit"
            bgColor="dark"
            size="small"
            label={saving ? "Saving..." : "Save profile"}
            disabled={saving}
            className="px-8 py-2 text-sm font-semibold"
          />
        </div>
      </form>
    </Modal>
  );
}
