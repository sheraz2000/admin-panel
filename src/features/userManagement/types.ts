export type UserRole = "fan" | "brand" | "admin";
export type UserStatus = "active" | "pending" | "suspended";

export type UserManagementRow = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  joinedAt: string;
  followers: number;
  totalOrders: number;
  avatarUrl?: string;
};

export type UserStats = {
  totalUsers: number;
  totalFans: number;
  totalBrands: number;
  totalAdmins: number;
  activeUsers: number;
  pendingUsers: number;
  suspendedUsers: number;
};