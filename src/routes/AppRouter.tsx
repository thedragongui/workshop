import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ChallengeDetailPage } from '@/pages/ChallengeDetailPage';
import { ChallengeHubPage } from '@/pages/ChallengeHubPage';
import { GameIntroPage } from '@/pages/GameIntroPage';
import { LandingPage } from '@/pages/LandingPage';
import { MissionBriefPage } from '@/pages/MissionBriefPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TeamRegistrationPage } from '@/pages/TeamRegistrationPage';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <LandingPage /> },
        { path: 'experience/briefing', element: <GameIntroPage /> },
        { path: 'experience/mission', element: <MissionBriefPage /> },
        { path: 'experience/challenges', element: <ChallengeHubPage /> },
        { path: 'experience/challenges/:slug', element: <ChallengeDetailPage /> },
        { path: 'team/register', element: <TeamRegistrationPage /> },
        { path: 'privacy', element: <PrivacyPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};

