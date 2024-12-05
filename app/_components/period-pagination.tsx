"use client";
import { useRouter } from "next/navigation";
import { Button } from "../_components/ui/button";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

const PaginationPeriod = ({ currentPage, totalPages }: PaginationProps) => {
  const router = useRouter();

  const handlePageChange = (page: number) => {
    router.push(`?page=${page}`);
  };

  return (
    <div className="mt-4 flex justify-center">
      <Button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        variant="outline"
      >
        Anterior
      </Button>
      {Array.from({ length: totalPages }, (_, index) => (
        <Button
          key={index}
          onClick={() => handlePageChange(index + 1)}
          className={`mx-1 px-4 py-2 ${
            currentPage === index + 1 ? "bg-blue-500 text-white" : ""
          } rounded`}
        >
          {index + 1}
        </Button>
      ))}
      <Button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Próximo
      </Button>
    </div>
  );
};

export default PaginationPeriod;
