import { db } from "@/app/_lib/prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";

export const canUserAddEmployee = async () => {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }
  const user = await clerkClient().users.getUser(userId);

  const totalEmployees = await db.funcionario.count({
    where: {
      empresa: {
        userId,
      },
    },
  });

  if (user.publicMetadata.subscriptionPlan === "Basic" && totalEmployees >= 5) {
    return false;
  }

  if (
    user.publicMetadata.subscriptionPlan === "Essential" &&
    totalEmployees >= 25
  ) {
    return false;
  }

  if (user.publicMetadata.subscriptionPlan === "Pro" && totalEmployees >= 100) {
    return false;
  }

  if (user.publicMetadata.subscriptionPlan === "Premium") {
    return true;
  }

  return true;
};
