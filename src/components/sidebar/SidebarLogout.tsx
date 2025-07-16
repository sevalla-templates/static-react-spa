
import React from "react";
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LogOut } from "lucide-react";

interface SidebarLogoutProps {
  handleSignOut: () => Promise<void>;
}

export function SidebarLogout({
  handleSignOut
}: SidebarLogoutProps) {
  return <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton onClick={handleSignOut}>
          <div className="flex items-center gap-3 px-3 py-3 rounded-md text-gray-200 hover:bg-blue-800 hover:text-white cursor-pointer transition-colors duration-200">
            <LogOut className="w-6 h-6" />
            <span className="text-xl font-medium text-white/95">Déconnexion</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>;
}
