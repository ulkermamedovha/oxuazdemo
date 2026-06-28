import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, ThumbsUp, ThumbsDown, Calendar } from "lucide-react";

export function NewsCard({ id, title, img, createdAt, view, like, dislike }) {
  // İstifadəçinin səsini yadda saxlayırıq: null, "like", və ya "dislike"
  const [userVote, setUserVote] = useState(null);

  // Düymələrə basıldıqda sayğacları vizual olaraq artırmaq üçün yerli dövlətlər (local state)
  const [likeCount, setLikeCount] = useState(like ?? 0);
  const [dislikeCount, setDislikeCount] = useState(dislike ?? 0);

  const handleLike = (e) => {
    e.preventDefault(); // Link keçidinin qarşısını almaq üçün
    
    if (userVote === "like") {
      // Əgər artıq like edibsə və yenidən basırsa, like-ı geri götürür
      setUserVote(null);
      setLikeCount((prev) => prev - 1);
    } else if (userVote === null) {
      // İlk dəfə like edirsə
      setUserVote("like");
      setLikeCount((prev) => prev + 1);
    }
    // Əgər userVote === "dislike" olarsa, bu funksiya işləməyəcək, çünki düymə aşağıda disabled olunub
  };

  const handleDislike = (e) => {
    e.preventDefault(); // Link keçidinin qarşısını almaq üçün
    
    if (userVote === "dislike") {
      // Əgər artıq dislike edibsə və yenidən basırsa, dislike-ı geri götürür
      setUserVote(null);
      setDislikeCount((prev) => prev - 1);
    } else if (userVote === null) {
      // İlk dəfə dislike edirsə
      setUserVote("dislike");
      setDislikeCount((prev) => prev + 1);
    }
    // Əgər userVote === "like" olarsa, bu funksiya işləməyəcək, çünki düymə aşağıda disabled olunub
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-md">
      
      {/* Şəklin Keçid Linki */}
      <Link 
        to="/news/$newsId" 
        params={{ newsId: String(id) }} 
        className="aspect-video overflow-hidden bg-muted"
      >
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* Başlığın Keçid Linki */}
        <Link 
          to="/news/$newsId" 
          params={{ newsId: String(id) }} 
          className="hover:text-primary transition-colors"
        >
          <h3 className="text-lg font-bold leading-snug line-clamp-2 text-foreground">
            {title}
          </h3>
        </Link>

        {/* Alt Panel: Tarix və İnteraktiv Düymələr */}
        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-muted-foreground border-t border-border/50">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <span>{createdAt ? new Date(createdAt).toLocaleDateString("az-AZ") : "Tarix yoxdur"}</span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Baxış Sayı */}
            <div className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              <span>{view ?? 0}</span>
            </div>

            {/* Like Düyməsi (Əgər istifadəçi dislike edibsə, bu düymə kliklənməz və solğun görünər) */}
            <button
              type="button"
              disabled={userVote === "dislike"}
              onClick={handleLike}
              className={`flex items-center gap-1 transition-all ${
                userVote === "like" 
                  ? "text-green-600 dark:text-green-400 font-bold scale-110" 
                  : "text-muted-foreground hover:text-green-600 disabled:opacity-30 disabled:hover:text-muted-foreground disabled:cursor-not-allowed"
              }`}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              <span>{likeCount}</span>
            </button>

            {/* Dislike Düyməsi (Əgər istifadəçi like edibsə, bu düymə kliklənməz və solğun görünər) */}
            <button
              type="button"
              disabled={userVote === "like"}
              onClick={handleDislike}
              className={`flex items-center gap-1 transition-all ${
                userVote === "dislike" 
                  ? "text-red-600 dark:text-red-400 font-bold scale-110" 
                  : "text-muted-foreground hover:text-red-600 disabled:opacity-30 disabled:hover:text-muted-foreground disabled:cursor-not-allowed"
              }`}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
              <span>{dislikeCount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}