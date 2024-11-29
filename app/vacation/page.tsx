import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";

const VactionPage = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }
  const empresa = await db.empresa.findMany({
    where: {
      userId: userId,
    },
  });
  if (empresa.length === 0) {
    redirect("/company");
  }
  return (
    <>
      <Navbar />
      <h1>Vacation Page</h1>
    </>
  );
};

export default VactionPage;
