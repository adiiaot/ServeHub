import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/dashboard/workspace-shell";
import type { UserRole } from "@/types/domain";

type WorkspacePageProps = Readonly<{
  role: UserRole;
  title: string;
  description?: string;
  children: ReactNode;
}>;

export function WorkspacePage({ role, title, description, children }: WorkspacePageProps) {
  return <WorkspaceShell role={role} title={title} description={description}>{children}</WorkspaceShell>;
}
