import { ArrowLeft, Eye, Globe, Newspaper, ThumbsDown, ThumbsUp, Activity } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-1">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className={`h-4 w-4 ${accent ?? "text-muted-foreground"}`} />
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}

export function AdminDashboard({ news, votes, onBack }) {
  const totalNews = news.length;
  const totalViews = news.reduce((sum, item) => sum + item.views, 0);
  const totalLikes = news.reduce(
    (sum, item) => sum + (votes[item.id]?.likes ?? item.likes),
    0
  );
  const totalDislikes = news.reduce(
    (sum, item) => sum + (votes[item.id]?.dislikes ?? item.dislikes),
    0
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Admin Dashboard</h2>
          <p className="text-sm text-muted-foreground">Sistemin ümumi vəziyyətinə baxış</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          Müştəri lentinə qayıt
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Newspaper} label="Total News" value={totalNews} accent="text-primary" />
        <StatCard
          icon={Activity}
          label="System Status"
          value={
            <span className="inline-flex items-center gap-1.5 text-emerald-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Active
            </span>
          }
          accent="text-emerald-600"
        />
        <StatCard icon={Globe} label="Active Language" value="AZ" accent="text-primary" />
        <StatCard
          icon={Eye}
          label="Total Views"
          value={totalViews.toLocaleString("az-AZ")}
        />
        <StatCard
          icon={ThumbsUp}
          label="Total Likes"
          value={totalLikes.toLocaleString("az-AZ")}
          accent="text-green-600"
        />
        <StatCard
          icon={ThumbsDown}
          label="Total Dislikes"
          value={totalDislikes.toLocaleString("az-AZ")}
          accent="text-black dark:text-white"
        />
      </div>
    </div>
  );
}
