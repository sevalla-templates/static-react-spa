import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
interface ProfilePhotoUploadProps {
  isLoading: boolean;
  isSubmitting: boolean;
  previewUrl: string | null;
  setPreviewUrl: (url: string | null) => void;
  form: any;
  readOnly?: boolean;
}
export function ProfilePhotoUpload({
  isLoading,
  isSubmitting,
  previewUrl,
  setPreviewUrl,
  form,
  readOnly = false
}: ProfilePhotoUploadProps) {
  const {
    user
  } = useAuth();
  const handleImagePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("L'image est trop volumineuse", {
          description: "La taille maximale autorisée est de 2MB"
        });
        return;
      }

      // Validate file type
      const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
      if (!validTypes.includes(file.type)) {
        toast.error("Format d'image non supporté", {
          description: "Formats acceptés: JPG, PNG, GIF, WEBP"
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  return <FormField control={form.control} name="profile_photo" render={({
    field: {
      value,
      onChange,
      ...field
    }
  }) => <FormItem className="bg-zinc-900">
          <FormLabel>Photo de profil</FormLabel>
          <FormControl>
            <div className="flex flex-col items-center space-y-4 bg-zinc-400">
              {isLoading ? <Skeleton className="h-36 w-36 rounded-full" /> : <Avatar className="h-36 w-36">
                  <AvatarImage src={previewUrl || undefined} className="object-cover" />
                  <AvatarFallback className="text-xl">
                    {user?.email?.charAt(0).toUpperCase() || "P"}
                  </AvatarFallback>
                </Avatar>}
              {!readOnly && <Input type="file" accept="image/png,image/jpeg,image/gif,image/webp" {...field} onChange={e => {
          onChange(e.target.files?.[0] || null);
          handleImagePreview(e);
        }} disabled={isLoading || isSubmitting} />}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>} />;
}