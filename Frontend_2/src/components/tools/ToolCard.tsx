import { useNavigate } from "react-router-dom";
import { ExternalLink, MessageSquare } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AITool } from "@/types";
import { StarRating } from "./StarRating";
import { CategoryBadge } from "./CategoryBadge";
import { PricingBadge } from "./PricingBadge";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  tool: AITool;
  index?: number;
}

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
  return (
    <Card
      className={cn(
        // Same theme as AdminReviews
        "bg-gray-800 border border-white/10 text-gray-200",
        "shadow-lg transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1",
        "animate-slide-up"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 border border-white/10 text-cyan-400 font-heading font-bold text-lg">
            {tool.name.charAt(0)}
          </div>
          <div className="flex gap-1.5">
            <CategoryBadge category={tool.category} />
            <PricingBadge pricing={tool.pricingModel} />
          </div>
        </div>

        <div className="mt-3">
          <h3 className="font-heading text-lg font-semibold leading-tight text-gray-100 transition-colors">
            {tool.name}
          </h3>
          <p className="mt-1.5 text-sm text-gray-400 line-clamp-2">
            {tool.description}
          </p>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="flex items-center gap-3">
          <StarRating rating={tool.averageRating} size="sm" showValue />
          <span className="text-xs text-gray-400">
            ({tool.totalReviews} reviews)
          </span>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          <span className="font-medium text-gray-300">Use case:</span>{" "}
          {tool.useCase}
        </p>
      </CardContent>

      <CardFooter className="gap-2 pt-0">
        <ViewButton tool={tool} />

        {/* Review button opens a popup dialog with the review form */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-gray-300 hover:bg-gray-700/40 hover:text-white"
            >
              <MessageSquare className="h-4 w-4" />
              Review
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border border-white/10 text-gray-200">
            <DialogHeader>
              <DialogTitle className="text-gray-100">
                Write a review for {tool.name}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-2">
              <ReviewForm toolId={String(tool.id)} />
            </div>
          </DialogContent>
        </Dialog>

        {tool.website && (
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 bg-gray-900 border-white/10 text-gray-300 hover:bg-gray-800 hover:text-white"
            onClick={() => window.open(tool.website, "_blank")}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

function ViewButton({ tool }: { tool: AITool }) {
  const navigate = useNavigate();

  function handleClick() {
    const primary = tool.website;
    const url = primary;

    if (url) {
      window.open(url, "_blank");
    } else {
      navigate(`/tool/${tool.id}`);
    }
  }

  return (
    <div className="flex-1">
      <Button
        variant="default"
        size="sm"
        className="w-full gap-2 bg-cyan-600 hover:bg-cyan-700 text-white"
        onClick={handleClick}
      >
        <MessageSquare className="h-4 w-4" />
        View
      </Button>
    </div>
  );
}
