import { formatDistanceToNow } from "date-fns";
import { User } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Review } from "@/types";
import { StarRating } from "@/components/tools/StarRating";

interface ReviewCardProps {
  review: Review;
  showStatus?: boolean;
}

export function ReviewCard({ review, showStatus = false }: ReviewCardProps) {
  const statusVariant = {
    pending: "pending",
    approved: "approved",
    rejected: "rejected",
  } as const;

  return (
    <Card className="bg-gray-900 text-white border border-gray-800 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-medium">{review.userName}</p>
              <p className="text-xs text-gray-400">
                {formatDistanceToNow(new Date(review.createdAt), {
                  addSuffix: true,
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <StarRating rating={review.rating} size="sm" />
            {showStatus && (
              <Badge
                variant="secondary"
                className={`capitalize ${
                  review.status === "approved"
                    ? "bg-green-600 text-white"
                    : review.status === "pending"
                    ? "bg-yellow-400 text-black"
                    : "bg-red-600 text-white"
                }`}
              >
                {review.status}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      {review.comment && (
        <CardContent className="pt-2">
          <p className="text-sm text-gray-200">{review.comment}</p>
        </CardContent>
      )}
    </Card>
  );
}
