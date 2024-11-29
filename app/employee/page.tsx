import { redirect } from "next/navigation";
import { db } from "../_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import AddEmployeeButton from "../_components/add-employee-button";
import { canUserAddEmployee } from "../_data/can-user-add-employee";
import { ScrollArea } from "../_components/ui/scroll-area";
import { DataTable } from "../_components/ui/data-table";
import { employeeColumns } from "./_columns";

const EmployeePage = async () => {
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

  const employees = await db.funcionario.findMany({
    where: {
      empresa: {
        userId: userId,
      },
    },
  });

  const userCanAddEmployee = await canUserAddEmployee();
  return (
    <>
      <Navbar />
      <div className="flex flex-col space-y-6 overflow-hidden p-6">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-bold">Funcionários</h1>
          <AddEmployeeButton userCanAddEmployee={userCanAddEmployee} />
        </div>
      </div>
      <div className="flex w-full items-center justify-center">
        <div className="w-2/4">
          <ScrollArea className="h-full">
            <DataTable
              columns={employeeColumns}
              data={JSON.parse(JSON.stringify(employees))}
            />
          </ScrollArea>
        </div>
      </div>
    </>
  );
};

export default EmployeePage;
