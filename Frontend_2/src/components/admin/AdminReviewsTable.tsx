import { Check, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/context/AppContext';
import { StarRating } from '@/components/tools/StarRating';
import { toast } from 'sonner';

export function AdminReviewsTable() {
  const { reviews, tools, approveReview, rejectReview } = useApp();

  const pendingReviews = reviews.filter(r => r.status === 'pending');
  const approvedReviews = reviews.filter(r => r.status === 'approved');
  const rejectedReviews = reviews.filter(r => r.status === 'rejected');

  const getToolName = (toolId: string) => {
    const tool = tools.find(t => t.id === toolId);
    return tool?.name || 'Unknown Tool';
  };

  const handleApprove = (reviewId: string) => {
    approveReview(reviewId);
    toast.success('Review approved! Tool rating has been updated.');
  };

  const handleReject = (reviewId: string) => {
    rejectReview(reviewId);
    toast.success('Review rejected.');
  };

  const statusVariant = {
    pending: 'pending',
    approved: 'approved',
    rejected: 'rejected',
  } as const;

  const renderTable = (reviewList: typeof reviews, showActions = false) => (
    <div className="rounded-xl border border-white/10 bg-gray-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-900 border-b border-white/10">
            <TableHead className="text-gray-300">Tool</TableHead>
            <TableHead className="text-gray-300">User</TableHead>
            <TableHead className="text-gray-300">Rating</TableHead>
            <TableHead className="text-gray-300">Comment</TableHead>
            <TableHead className="text-gray-300">Date</TableHead>
            <TableHead className="text-gray-300">Status</TableHead>
            {showActions && (
              <TableHead className="text-right text-gray-300">
                Actions
              </TableHead>
            )}
          </TableRow>
        </TableHeader>

        <TableBody>
          {reviewList.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={showActions ? 7 : 6}
                className="text-center text-gray-400 py-8"
              >
                No reviews found
              </TableCell>
            </TableRow>
          ) : (
            reviewList.map(review => (
              <TableRow
                key={review.id}
                className="border-b border-white/5 hover:bg-gray-700/40 transition"
              >
                <TableCell className="font-medium text-gray-200">
                  {getToolName(review.toolId)}
                </TableCell>
                <TableCell className="text-gray-300">
                  {review.userName}
                </TableCell>
                <TableCell>
                  <StarRating rating={review.rating} size="sm" />
                </TableCell>
                <TableCell className="max-w-[200px] truncate text-gray-400">
                  {review.comment || '-'}
                </TableCell>
                <TableCell className="text-sm text-gray-500">
                  {formatDistanceToNow(new Date(review.createdAt), {
                    addSuffix: true,
                  })}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={statusVariant[review.status]}
                    className="capitalize"
                  >
                    {review.status}
                  </Badge>
                </TableCell>

                {showActions && (
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleApprove(review.id)}
                        className="text-green-400 hover:bg-green-400/10"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleReject(review.id)}
                        className="text-red-400 hover:bg-red-400/10"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-4">
      <h2 className="font-heading text-xl font-semibold text-gray-200">
        Moderate Reviews
      </h2>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="bg-gray-900 border border-white/10">
          <TabsTrigger value="pending" className="gap-2 text-gray-300">
            Pending
            {pendingReviews.length > 0 && (
              <Badge
                variant="pending"
                className="ml-1 h-5 w-5 p-0 justify-center"
              >
                {pendingReviews.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved" className="text-gray-300">
            Approved ({approvedReviews.length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="text-gray-300">
            Rejected ({rejectedReviews.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-4">
          {renderTable(pendingReviews, true)}
        </TabsContent>

        <TabsContent value="approved" className="mt-4">
          {renderTable(approvedReviews)}
        </TabsContent>

        <TabsContent value="rejected" className="mt-4">
          {renderTable(rejectedReviews)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
