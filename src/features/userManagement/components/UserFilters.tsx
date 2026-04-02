import SearchBar from "../../../shared/components/ui/SearchBar";
import Button from "../../../shared/components/ui/Button";

type UserFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  selectedRole: string;
  onRoleChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  onReset: () => void;
};

const selectClassName =
  "h-11 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-200";

export default function UserFilters({
  search,
  onSearchChange,
  selectedRole,
  onRoleChange,
  selectedStatus,
  onStatusChange,
  onReset,
}: UserFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="w-full lg:flex-1">
        <SearchBar
          value={search}
          onChange={onSearchChange}
          placeholder="Search by name, email, phone, or ID..."
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto">
        <select
          value={selectedRole}
          onChange={(e) => onRoleChange(e.target.value)}
          className={selectClassName}
        >
          <option value="all">All Roles</option>
          <option value="fan">Fan</option>
          <option value="brand">Brand</option>
          <option value="admin">Admin</option>
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className={selectClassName}
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="suspended">Suspended</option>
        </select>

        <Button variant="outline" onClick={onReset} fullWidth>
          Reset Filters
        </Button>
      </div>
    </div>
  );
}

