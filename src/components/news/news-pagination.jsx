import { useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function NewsPagination({ totalPages }) {
  const navigate = useNavigate();
  
  // URL-dən hazırkı aktiv səhifə nömrəsini oxuyuruq
  const search = useSearch({ strict: false });
  const currentPage = Number(search?.page) || 1;

  // Düyməyə basanda linki (URL) yeniləyən əsas funksiya
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      navigate({
        from: '.', // <--- TanStack Router üçün təhlükəsiz keçid təmin edir
        search: (prev) => ({ ...prev, page: newPage }),
      });
    }
  };

  // Əgər cəmi 1 səhifə xəbər varsa, pagination hissəsini gizlədirik
  if (totalPages <= 1) return null;

  return (
    // flex-wrap əlavə olundu ki, düymələr çox olsa alt sətirə düşsün, dizayn dağılmasın
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-6">
      {/* Əvvəlki Səhifə Düyməsi */}
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:hover:bg-background"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Səhifə Nömrələrinin Düymələri */}
      {Array.from({ length: totalPages }).map((_, index) => {
        const pageNum = index + 1;
        const isActive = pageNum === currentPage;

        return (
          <button
            key={pageNum}
            type="button"
            onClick={() => handlePageChange(pageNum)}
            className={`flex h-9 w-9 items-center justify-center rounded-md border text-sm font-medium transition-colors ${
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-foreground hover:bg-muted"
            }`}
          >
            {pageNum}
          </button>
        );
      })}

      {/* Növbəti Səhifə Düyməsi */}
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:hover:bg-background"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}