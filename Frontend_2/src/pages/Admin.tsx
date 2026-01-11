import { Navigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { AdminToolsTable } from '@/components/admin/AdminToolsTable';
import { AdminReviewsTable } from '@/components/admin/AdminReviewsTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/context/AppContext';
import { Wrench, MessageSquare, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Admin() {
  const { isAdmin, tools, reviews } = useApp();

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const pendingReviewsCount = reviews.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden text-white">
      <Header />

      {/* Floating Neon Blobs */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 opacity-30 blur-3xl animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 opacity-30 blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <main className="container py-10 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-lg">
              <LayoutDashboard className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-white/60">
                Control your AI platform like a command center
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mb-10 grid gap-6 sm:grid-cols-3">
          {/* Total Tools */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/20">
                <Wrench className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">{tools.length}</p>
                <p className="text-sm text-white/60">Total Tools</p>
              </div>
            </div>
          </motion.div>

          {/* Approved Reviews */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-400/20">
                <MessageSquare className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">
                  {reviews.filter(r => r.status === 'approved').length}
                </p>
                <p className="text-sm text-white/60">Approved Reviews</p>
              </div>
            </div>
          </motion.div>

          {/* Pending Reviews */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 shadow-lg"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/20">
                <MessageSquare className="h-6 w-6 text-yellow-400" />
              </div>
              <div>
                <p className="text-3xl font-bold">{pendingReviewsCount}</p>
                <p className="text-sm text-white/60">Pending Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="tools" className="space-y-8">
          <TabsList className="grid w-full max-w-md grid-cols-2 rounded-xl bg-white/10 backdrop-blur-lg">
            <TabsTrigger
              value="tools"
              className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400 data-[state=active]:to-purple-500 data-[state=active]:text-white"
            >
              <Wrench className="h-4 w-4" />
              Tools
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white"
            >
              <MessageSquare className="h-4 w-4" />
              Reviews
              {pendingReviewsCount > 0 && (
                <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-xs text-black">
                  {pendingReviewsCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tools">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4"
            >
              <AdminToolsTable />
            </motion.div>
          </TabsContent>

          <TabsContent value="reviews">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-4"
            >
              <AdminReviewsTable />
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Blob Animation */}
      <style>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(40px,-60px) scale(1.1); }
          66% { transform: translate(-30px,40px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
