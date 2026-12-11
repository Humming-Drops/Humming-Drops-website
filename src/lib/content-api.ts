import { apiError } from "@/lib/api-response";
import { auth, getAppUserById, hasPermission } from "@/lib/auth/server";

/** Signed-in staff member with the permission, or the error response to return. */
export async function requireStaff(permission: "content:write" | "content:publish") {
  const { userId } = await auth();
  if (!userId) return { error: apiError("Unauthorized", 401) } as const;
  if (!(await hasPermission(permission))) return { error: apiError("Forbidden", 403) } as const;
  const user = await getAppUserById(userId);
  if (!user) return { error: apiError("Application account not linked", 404) } as const;
  return { user } as const;
}
