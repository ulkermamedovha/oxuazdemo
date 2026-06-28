import { useMemo, useState } from "react";
import { LayoutDashboard } from "lucide-react";

import { SocialSidebar } from "@/components/demo/social-sidebar";
import { DemoHeader } from "@/components/demo/demo-header";
import { LoginModal } from "@/components/demo/login-modal";
import { AdminDashboard } from "@/components/demo/admin-dashboard";
import { DemoNewsCard } from "@/components/demo/demo-news-card";
import { NewsDetailModal } from "@/components/demo/news-detail-modal";
import { DemoPagination } from "@/components/demo/demo-pagination";
import { Button } from "@/components/ui/button";
import { MOCK_NEWS } from "@/components/demo/mock-news";

const PAGE_SIZE = 4;

function initialVotes() {
  return Object.fromEntries(
    MOCK_NEWS.map((item) => [
      item.id,
      { type: null, likes: item.likes, dislikes: item.dislikes },
    ])
  );
}

export default function DemoPage() {
  const [votes, setVotes] = useState(initialVotes);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(MOCK_NEWS.length / PAGE_SIZE);
  const pagedNews = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return MOCK_NEWS.slice(start, start + PAGE_SIZE);
  }, [currentPage]);

  const [selectedNews, setSelectedNews] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const [loginOpen, setLoginOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);

  function handleVote(id, type) {
    setVotes((prev) => {
      const current = prev[id] ?? { type: null, likes: 0, dislikes: 0 };
      const turningOff = current.type === type;
      let { likes, dislikes } = current;

      if (turningOff) {
        if (type === "like") likes = Math.max(0, likes - 1);
        else dislikes = Math.max(0, dislikes - 1);
      } else {
        if (current.type === "like") likes = Math.max(0, likes - 1);
        if (current.type === "dislike") dislikes = Math.max(0, dislikes - 1);
        if (type === "like") likes += 1;
        else dislikes += 1;
      }

      return { ...prev, [id]: { type: turningOff ? null : type, likes, dislikes } };
    });
  }

  function handleOpenDetail(item) {
    setSelectedNews(item);
    setDetailOpen(true);
  }

  function handleLoginSuccess() {
    setIsAuthenticated(true);
    setLoginOpen(false);
    setIsAdminView(true);
  }

  function handleLogout() {
    setIsAuthenticated(false);
    setIsAdminView(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[64px_1fr]">
        <SocialSidebar className="hidden" />

        <div className="flex flex-col gap-6">
          {/* Header toolbar */}
          <DemoHeader
            isAuthenticated={isAuthenticated}
            onLoginClick={() => setLoginOpen(true)}
            onLogout={handleLogout}
          />

          {isAuthenticated && isAdminView ? (
            <AdminDashboard
              news={MOCK_NEWS}
              votes={votes}
              onBack={() => setIsAdminView(false)}
            />
          ) : (
            <div className="flex flex-col gap-4">
              {/* Section header: "Kateqoriyalar" + Admin panel button top-right */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Kateqoriyalar
                </h2>
                {isAuthenticated && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAdminView(true)}
                    className="gap-1.5"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Giris
                  </Button>
                )}
              </div>

              {/* News grid — click anywhere on card to open detail */}
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {pagedNews.map((item) => (
                  <DemoNewsCard
                    key={item.id}
                    item={item}
                    vote={votes[item.id]}
                    onVote={handleVote}
                    onOpen={handleOpenDetail}
                  />
                ))}
              </div>

              <DemoPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </div>
      </div>

      <LoginModal open={loginOpen} onOpenChange={setLoginOpen} onSuccess={handleLoginSuccess} />

      <NewsDetailModal
        item={selectedNews}
        vote={selectedNews ? votes[selectedNews.id] : null}
        onVote={handleVote}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
