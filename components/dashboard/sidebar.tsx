"use client";
import React, { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import {
  BarChart,
  FileText,
  LayoutDashboard,
  MessageCircle,
  Settings,
} from "lucide-react";
import Link from "next/link";
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Mobile Sidebar */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="outline" 
            size="sm"
            className="md:hidden m-3 sm:m-4 min-h-[44px] min-w-[44px] p-2"
          >
            <LayoutDashboard className="h-5 w-5" />
            <span className="sr-only">Open navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] sm:w-[300px] p-0">
          <DashboardSidebar closeSheet={() => setIsOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="hidden md:block h-screen w-[250px] lg:w-[280px] border-r bg-background flex-shrink-0">
        <DashboardSidebar />
      </div>
    </div>
  );
};

export default Sidebar;

function DashboardSidebar({ closeSheet }: { closeSheet?: () => void }) {
  return (
    <div className="h-full px-4 sm:px-6 py-6 overflow-y-auto">
      <div className="flex items-center gap-2 mb-6 sm:mb-8 px-2">
        <Link href={"/"} onClick={closeSheet}>
          <span className="text-lg sm:text-xl font-bold">ByteCode</span>
        </Link>
      </div>
      <nav className="space-y-1">
        <Link href={"/dashboard"}>
          <Button
            variant="ghost"
            className="w-full justify-start min-h-[44px] text-sm sm:text-base"
            onClick={closeSheet}
          >
            <LayoutDashboard className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Overview</span>
          </Button>
        </Link>

        <Link href={"/dashboard/articles/create"}>
          <Button
            variant="ghost"
            className="w-full justify-start min-h-[44px] text-sm sm:text-base"
            onClick={closeSheet}
          >
            <FileText className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Articles</span>
          </Button>
        </Link>
        <Link href={"/dashboard/comments"}>
          <Button
            variant="ghost"
            className="w-full justify-start min-h-[44px] text-sm sm:text-base"
            onClick={closeSheet}
          >
            <MessageCircle className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Comments</span>
          </Button>
        </Link>
        <Link href={"/dashboard/analytics"}>
          <Button
            variant="ghost"
            className="w-full justify-start min-h-[44px] text-sm sm:text-base"
            onClick={closeSheet}
          >
            <BarChart className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Analytics</span>
          </Button>
        </Link>
        <Link href={"/dashboard/settings"}>
          <Button
            variant="ghost"
            className="w-full justify-start min-h-[44px] text-sm sm:text-base"
            onClick={closeSheet}
          >
            <Settings className="mr-3 h-4 w-4 flex-shrink-0" />
            <span>Settings</span>
          </Button>
        </Link>
      </nav>
    </div>
  );
}
