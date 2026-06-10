import { CreatorPanelHeader } from "@/components/CreatorPanelHeader";
import { CreatorPanelShell } from "@/components/CreatorPanelShell";
import { parseDateRange } from "@/config/dateRanges";
import { PreviewCenterPanel } from "@/features/tenant/components/PreviewCenterPanel";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default function PreviewPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);

  return (
    <CreatorPanelShell dateRange={period} requiredPermission="manage_settings">
      <div className="space-y-6">
        <CreatorPanelHeader
          title="Центр превью"
          description="Просмотрите Mini App с локальным черновиком через tenantPreview."
          badges={[
            { label: "Демо", tone: "muted" },
            { label: "Локальный черновик", tone: "warning" },
            { label: "Backend не подключён", tone: "warning" }
          ]}
        />
        <PreviewCenterPanel />
      </div>
    </CreatorPanelShell>
  );
}
