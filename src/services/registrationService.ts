import { apiClient } from '@/services/apiClient';

export type TeamRegistrationPayload = {
  teamName: string;
  contactEmail: string;
  participants: string;
  timeSlot: string;
};

const shouldUseStub = import.meta.env.VITE_USE_API_STUB === 'true';

export const registerTeam = async (payload: TeamRegistrationPayload) => {
  if (shouldUseStub) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { ok: true, payload };
  }

  const response = await apiClient.post('/teams/register/', payload);
  return response.data;
};
