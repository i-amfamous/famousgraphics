import { AdminHeader } from "@/components/admin/admin-ui";
import { SettingsForm } from "@/components/admin/settings-form";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <>
      <AdminHeader
        eyebrow="Configuration"
        title="Website settings"
        description="Control brand identity, homepage copy and contact details, no code required."
      />
      <SettingsForm settings={settings} />
    </>
  );
}
