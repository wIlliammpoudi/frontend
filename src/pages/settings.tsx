import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/authStore";
import { useState, useRef } from "react";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { handleApiError } from "@/services/api";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";
import { getRelativeAvatarUrl } from "@/lib/utils";

// Schéma pour la mise à jour du profil
const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  email: z.string().email("Invalid email address").optional(),
});

// Schéma pour la mise à jour du mot de passe
const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmNewPassword: z.string().min(1, "Confirm new password is required"),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "New passwords do not match",
  path: ["confirmNewPassword"],
});

export function Settings() {
  const { user, logout, updateProfile, uploadAvatar, changePassword, deleteAccount } = useAuthStore();
  const navigate = useNavigate();
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(getRelativeAvatarUrl(user?.avatarUrl) || null);
  const [avatarMessage, setAvatarMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogout = () => {
    logout();
    setIsLogoutConfirmOpen(false);
    navigate("/login");
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteAccount();
      setIsDeleteConfirmOpen(false);
      navigate("/login");
      // Maybe show a toast notification here
    } catch (error) {
      // Handle error, maybe show a toast
      console.error("Failed to delete account:", error);
    }
  };

  // Formulaire de profil
  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
    },
  });

  const onProfileSubmit = async (data: z.infer<typeof profileSchema>) => {
    setProfileMessage(null);
    try {
      await updateProfile(data);
      setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setProfileMessage({ type: 'error', text: handleApiError(error) });
    }
  };

  // Formulaire de mot de passe
  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onPasswordSubmit = async (data: z.infer<typeof passwordSchema>) => {
    setPasswordMessage(null);
    try {
      const { currentPassword, newPassword } = data;
      await changePassword({ currentPassword, newPassword });
      setPasswordMessage({ type: 'success', text: 'Password changed successfully!' });
      passwordForm.reset();
      setIsPasswordDialogOpen(false); // Close dialog on success
    } catch (error) {
      setPasswordMessage({ type: 'error', text: handleApiError(error) });
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleAvatarUpload = async () => {
    if (avatarFile) {
      setAvatarMessage(null);
      try {
        await uploadAvatar(avatarFile);
        setAvatarMessage({ type: 'success', text: 'Avatar updated successfully!' });
        setAvatarFile(null);
        // Update avatar preview from the updated user object in the store
        setAvatarPreview(getRelativeAvatarUrl(user?.avatarUrl) || null);
      } catch (error) {
        setAvatarMessage({ type: 'error', text: handleApiError(error) });
      }
    }
  };


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      {/* Appearance Settings */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Appearance</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Customize the look and feel of the application.
        </p>
        <div className="flex items-center gap-4">
          <Label htmlFor="theme-toggle">Theme</Label>
        </div>
      </section>

      {/* Avatar Settings */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Avatar</h2>
        <div className="flex items-center gap-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src={avatarPreview || undefined} alt="User avatar" />
            <AvatarFallback>
              <User className="h-12 w-12" />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-2">
            <Button onClick={() => fileInputRef.current?.click()}>Change Avatar</Button>
            <Input 
              type="file"
              ref={fileInputRef}
              onChange={handleAvatarChange}
              className="hidden"
              accept="image/png, image/jpeg"
            />
            {avatarFile && (
              <div className="flex items-center gap-2">
                <p className="text-sm text-gray-500">New avatar selected.</p>
                <Button onClick={handleAvatarUpload} size="sm">Save</Button>
                <Button 
                  onClick={() => {
                    setAvatarFile(null);
                    setAvatarPreview(user?.avatarUrl || null);
                    if(fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  variant="ghost"
                  size="sm"
                >
                  Cancel
                </Button>
              </div>
            )}
            {avatarMessage && (
              <p className={avatarMessage.type === 'success' ? 'text-green-500' : 'text-red-500'}>
                {avatarMessage.text}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Profile Settings */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Profile Settings</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your profile information.
        </p>
        <Form {...profileForm}>
          <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4 max-w-md">
            <FormField
              control={profileForm.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={profileForm.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={profileForm.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {profileMessage && (
              <p className={profileMessage.type === 'success' ? 'text-green-500' : 'text-red-500'}>
                {profileMessage.text}
              </p>
            )}
            <Button type="submit" disabled={profileForm.formState.isSubmitting}>
              Save Profile
            </Button>
          </form>
        </Form>
      </section>

      {/* Account Settings */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Account Settings</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your account preferences and security.
        </p>
        
        {/* Change Password */}
        <h3 className="text-xl font-semibold">Change Password</h3>
        <Dialog open={isPasswordDialogOpen} onOpenChange={(isOpen) => {
          setIsPasswordDialogOpen(isOpen);
          if (!isOpen) {
            passwordForm.reset();
            setPasswordMessage(null);
          }
        }}>
          <DialogTrigger asChild>
            <Button>Change Password</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Change Password</DialogTitle>
            </DialogHeader>
            <Form {...passwordForm}>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
                <FormField
                  control={passwordForm.control}
                  name="currentPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Password</FormLabel>
                      <FormControl>
                        <PasswordInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <PasswordInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={passwordForm.control}
                  name="confirmNewPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm New Password</FormLabel>
                      <FormControl>
                        <PasswordInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {passwordMessage && (
                  <p className={passwordMessage.type === 'success' ? 'text-green-500' : 'text-red-500'}>
                    {passwordMessage.text}
                  </p>
                )}
                <DialogFooter>
                  <Button type="submit" disabled={passwordForm.formState.isSubmitting}>
                    Save Changes
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Delete Account */}
        <h3 className="text-xl font-semibold mt-8">Delete Account</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Permanently delete your account and all associated data.
        </p>
        <Dialog open={isDeleteConfirmOpen} onOpenChange={setIsDeleteConfirmOpen}>
          <DialogTrigger asChild>
            <Button variant="destructive">
              Delete Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Account Deletion</DialogTitle>
              <DialogDescription>
                Are you absolutely sure you want to delete your account? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">
                  Cancel
                </Button>
              </DialogClose>
              <Button variant="destructive" onClick={handleDeleteAccount}>
                Confirm Deletion
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Logout Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Logout</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Log out from your account.
        </p>
        <Dialog open={isLogoutConfirmOpen} onOpenChange={setIsLogoutConfirmOpen}>
          <DialogTrigger asChild>
            <Button variant="destructive">
              Logout
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Logout</DialogTitle>
              <DialogDescription>
                Are you sure you want to log out? You will need to log in again to access your account.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="ghost">
                  Cancel
                </Button>
              </DialogClose>
              <Button variant="destructive" onClick={handleLogout}>
                Confirm Logout
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
}