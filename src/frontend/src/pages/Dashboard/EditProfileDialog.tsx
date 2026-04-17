import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSaveUserProfile } from "@/hooks/useBackend";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface EditProfileDialogProps {
  open: boolean;
  onClose: () => void;
  currentName: string;
  currentBio: string;
}

export function EditProfileDialog({
  open,
  onClose,
  currentName,
  currentBio,
}: EditProfileDialogProps) {
  const [name, setName] = useState(currentName);
  const [bio, setBio] = useState(currentBio);
  const { mutateAsync: saveProfile, isPending } = useSaveUserProfile();

  useEffect(() => {
    setName(currentName);
    setBio(currentBio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentName, currentBio]);

  async function handleSave() {
    if (!name.trim()) return;
    try {
      await saveProfile({ name: name.trim(), bio: bio.trim() });
      toast.success("Profile updated successfully");
      onClose();
    } catch {
      toast.error("Failed to update profile");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-md"
        data-ocid="dashboard.edit_profile_dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">Edit Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="profile-name">Display Name</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              data-ocid="dashboard.profile_name_input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-bio">Bio</Label>
            <Textarea
              id="profile-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={3}
              data-ocid="dashboard.profile_bio_input"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isPending}
            data-ocid="dashboard.edit_profile_cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isPending || !name.trim()}
            data-ocid="dashboard.edit_profile_save_button"
          >
            {isPending ? "Saving…" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
