import { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useApp } from "@/context/AppContext";
import { AITool } from "@/types";
import { CategoryBadge } from "@/components/tools/CategoryBadge";
import { PricingBadge } from "@/components/tools/PricingBadge";
import { StarRating } from "@/components/tools/StarRating";
import { ToolFormDialog } from "./ToolFormDialog";
import { toast } from "sonner";

export function AdminToolsTable() {
  const { tools, deleteTool } = useApp();
  const [formOpen, setFormOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<AITool | undefined>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [toolToDelete, setToolToDelete] = useState<AITool | null>(null);

  const handleEdit = (tool: AITool) => {
    setEditingTool(tool);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditingTool(undefined);
    setFormOpen(true);
  };

  const handleDeleteClick = (tool: AITool) => {
    setToolToDelete(tool);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (toolToDelete) {
      deleteTool(toolToDelete.id);
      toast.success("Tool deleted successfully!");
    }
    setDeleteDialogOpen(false);
    setToolToDelete(null);
  };

  return (
    <div className="space-y-4 text-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-semibold">Manage Tools</h2>
        <Button
          onClick={handleAdd}
          className="gap-2 bg-gray-700 hover:bg-gray-600 text-gray-100"
        >
          <Plus className="h-4 w-4" />
          Add Tool
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-white/10 bg-gray-800">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-900 border-b border-white/10">
              <TableHead className="text-gray-300">Name</TableHead>
              <TableHead className="text-gray-300">Category</TableHead>
              <TableHead className="text-gray-300">Pricing</TableHead>
              <TableHead className="text-gray-300">Rating</TableHead>
              <TableHead className="text-gray-300">Reviews</TableHead>
              <TableHead className="text-right text-gray-300">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {tools.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-gray-400 py-8"
                >
                  No tools found
                </TableCell>
              </TableRow>
            ) : (
              tools.map((tool) => (
                <TableRow
                  key={tool.id}
                  className="border-b border-white/5 hover:bg-gray-700/40 transition"
                >
                  <TableCell className="font-medium text-gray-200">
                    {tool.name}
                  </TableCell>

                  <TableCell>
                    <CategoryBadge category={tool.category} />
                  </TableCell>

                  <TableCell>
                    <PricingBadge pricing={tool.pricingModel} />
                  </TableCell>

                  <TableCell>
                    <StarRating
                      rating={tool.averageRating}
                      size="sm"
                      showValue
                    />
                  </TableCell>

                  <TableCell className="text-gray-300">
                    {tool.totalReviews}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(tool)}
                        className="text-cyan-400 hover:bg-cyan-400/10"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteClick(tool)}
                        className="text-red-400 hover:bg-red-400/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Tool Form Dialog */}
      <ToolFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        tool={editingTool}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-gray-900 border border-white/10 text-gray-200">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gray-100">
              Delete Tool
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              Are you sure you want to delete "{toolToDelete?.name}"? This
              action cannot be undone and will also delete all associated
              reviews.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-gray-400 border border-gray-700 hover:bg-gray-800/40">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
