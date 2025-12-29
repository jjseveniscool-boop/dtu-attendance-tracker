import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAttendance } from '@/hooks/useAttendance';
import { Header } from '@/components/Header';
import { OverallStats } from '@/components/OverallStats';
import { SubjectCard } from '@/components/SubjectCard';
import { ResetConfirmDialog } from '@/components/ResetConfirmDialog';
import { Footer } from '@/components/Footer';
import { Helmet } from 'react-helmet-async';
import { Loader2 } from 'lucide-react';

const Index = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  
  const { subjects, loading: dataLoading, updateSubject, resetAllData, calculateStats, getOverallStats } = useAttendance(user?.id);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth', { replace: true });
    }
  }, [user, authLoading, navigate]);

  if (authLoading || dataLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const overallStats = getOverallStats();

  return (
    <>
      <Helmet>
        <title>DTU Attendance Tracker | Track Your Class Attendance</title>
        <meta name="description" content="Track your DTU attendance easily. Calculate attendance percentage, know if you're safe or at risk, and plan your classes to maintain 75% attendance." />
        <meta name="keywords" content="DTU, attendance tracker, college attendance, attendance calculator, Delhi Technological University" />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col">
        <Header onResetClick={() => setIsResetDialogOpen(true)} onSignOut={signOut} user={user} />

        <main className="flex-1 container mx-auto px-4 py-6 sm:py-8">
          {/* Overall Stats */}
          <OverallStats {...overallStats} />

          {/* Section Header */}
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">Your Subjects</h2>
              <p className="text-sm text-muted-foreground">Click on subject name to edit</p>
            </div>
            <div className="px-3 py-1.5 bg-secondary rounded-full text-xs font-medium text-secondary-foreground">
              {subjects.length} Subjects
            </div>
          </div>

          {/* Subject Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {subjects.map((subject, index) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                stats={calculateStats(subject)}
                onUpdate={updateSubject}
                index={index}
              />
            ))}
          </div>
        </main>

        <Footer />

        {/* Reset Confirmation Dialog */}
        <ResetConfirmDialog
          isOpen={isResetDialogOpen}
          onClose={() => setIsResetDialogOpen(false)}
          onConfirm={resetAllData}
        />
      </div>
    </>
  );
};

export default Index;
