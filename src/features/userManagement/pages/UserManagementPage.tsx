import { useMemo, useState } from "react";
import { toast } from "sonner";

import Button from "../../../shared/components/ui/Button";
import PageHeader from "../../../shared/components/ui/PageHeader";
import { useMediaQuery } from "../../../shared/hooks/useMediaQuery";
import { userManagementRows, userManagementStats } from "../data/userManagement.mock";
import UserFilters from "../components/UserFilters";
import UserMobileList from "../components/UserMobileList";
import UserStatCard from "../components/UserStatCard";
import UserTable from "../components/UserTable";
import type { UserManagementRow } from "../types";

export default function UserManagementPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [users, setUsers] = useState(userManagementRows);
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        `${user.fullName} ${user.email} ${user.phone} ${user.id}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesRole =
        selectedRole === "all" ? true : user.role === selectedRole;

      const matchesStatus =
        selectedStatus === "all" ? true : user.status === selectedStatus;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, selectedRole, selectedStatus, users]);

  const resetFilters = () => {
    setSearch("");
    setSelectedRole("all");
    setSelectedStatus("all");
  };

  function handleAddUser() {
    const nextSequence =
      users.reduce((maxValue, user) => {
        const parsedValue = Number.parseInt(user.id.replace(/\D/g, ""), 10);

        if (Number.isNaN(parsedValue)) {
          return maxValue;
        }

        return Math.max(maxValue, parsedValue);
      }, 1000) + 1;

    const newUser: UserManagementRow = {
      id: `USR-${nextSequence}`,
      fullName: "New Creator Demo",
      email: `creator.${nextSequence}@example.com`,
      phone: "+44 7700 900999",
      role: "brand",
      status: "pending",
      joinedAt: new Date().toISOString(),
      followers: 0,
      totalOrders: 0,
      avatarUrl: "",
    };

    setUsers((currentUsers) => [newUser, ...currentUsers]);
    resetFilters();

    toast.success("New user added", {
      description: `${newUser.fullName} was inserted into the user management list.`,
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        subtitle="Manage fans, brands, and admins across the platform. Review account status, role distribution, and user activity from one place."
        actions={<Button onClick={handleAddUser}>Add New User</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <UserStatCard
          title="Total Users"
          value={userManagementStats.totalUsers.toLocaleString()}
          helperText="All registered platform accounts"
        />
        <UserStatCard
          title="Fans"
          value={userManagementStats.totalFans.toLocaleString()}
          helperText="General users and supporters"
        />
        <UserStatCard
          title="Brands"
          value={userManagementStats.totalBrands.toLocaleString()}
          helperText="Campaign creators and sellers"
        />
        <UserStatCard
          title="Admins"
          value={userManagementStats.totalAdmins.toLocaleString()}
          helperText="Internal management accounts"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <UserStatCard
          title="Active Users"
          value={userManagementStats.activeUsers.toLocaleString()}
        />
        <UserStatCard
          title="Pending Users"
          value={userManagementStats.pendingUsers.toLocaleString()}
        />
        <UserStatCard
          title="Suspended Users"
          value={userManagementStats.suspendedUsers.toLocaleString()}
        />
      </div>

      <UserFilters
        search={search}
        onSearchChange={setSearch}
        selectedRole={selectedRole}
        onRoleChange={setSelectedRole}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        onReset={resetFilters}
      />

      {isDesktop ? (
        <UserTable data={filteredUsers} />
      ) : (
        <UserMobileList data={filteredUsers} />
      )}
    </div>
  );
}
