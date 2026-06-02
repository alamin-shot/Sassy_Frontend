import { Input } from "@/components/shared/ui/input";

interface ToolbarProps {
  searchPlaceholder?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  children?: React.ReactNode;
}

export default function DataTableToolbar({
  searchPlaceholder = "Search...",
  searchValue,
  onSearchChange,
  children,
}: ToolbarProps) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <Input
        placeholder={searchPlaceholder}
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
        className="max-w-sm"
      />
      {children}
    </div>
  );
}
