
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ProfilePhotoUpload } from "./ProfilePhotoUpload";
import { PhoneNumberInput } from "./PhoneNumberInput";
import { NameFields } from "./NameFields";
import { useProfileForm } from "@/hooks/useProfileForm";
import { Skeleton } from "@/components/ui/skeleton";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { HourlyRateInput } from "./HourlyRateInput";

interface ProfileFormProps {
  userId?: string;
  readOnly?: boolean;
}

export function ProfileForm({ userId, readOnly = false }: ProfileFormProps) {
  const {
    form,
    previewUrl,
    setPreviewUrl,
    isLoadingProfile,
    isSubmitting,
    onSubmit,
    user
  } = useProfileForm(userId);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-6">
          <ProfilePhotoUpload
            isLoading={isLoadingProfile}
            isSubmitting={isSubmitting}
            previewUrl={previewUrl}
            setPreviewUrl={setPreviewUrl}
            form={form}
            readOnly={readOnly}
          />

          {/* Display user email */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Email</p>
            {isLoadingProfile ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <p className="text-base p-2 bg-muted rounded-md">{user?.email}</p>
            )}
          </div>

          <NameFields
            isLoading={isLoadingProfile}
            isSubmitting={isSubmitting}
            form={form}
            readOnly={readOnly}
          />

          <PhoneNumberInput
            isLoading={isLoadingProfile}
            isSubmitting={isSubmitting}
            form={form}
            readOnly={readOnly}
          />

          {/* Hourly Rate Input using the new component */}
          <HourlyRateInput
            isLoading={isLoadingProfile}
            isSubmitting={isSubmitting}
            form={form}
            readOnly={readOnly}
          />
        </div>

        {!readOnly && (
          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoadingProfile || isSubmitting}
          >
            {isSubmitting ? "Mise à jour..." : "Mettre à jour le profil"}
          </Button>
        )}
      </form>
    </Form>
  );
}
