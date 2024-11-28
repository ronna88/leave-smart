import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";

const EmployeePage = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }

  const employees = await db.funcionario.findMany({
    where: {
      empresa: {
        userId: userId,
      },
    },
  });

  return (
    <>
      <Navbar />
      <div>
        <h1>Employee Page</h1>
        <ul>
          {employees.map((employee) => (
            <li key={employee.id}>
              {employee.name} - {employee.cpf}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default EmployeePage;
