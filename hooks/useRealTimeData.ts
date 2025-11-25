import { useState, useEffect } from 'react';
import { subscribeToActivities } from '@/services/activityService';
import { Activity } from '@/models/Activity';

export const useRealTimeActivities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToActivities((updatedActivities) => {
      setActivities(updatedActivities);
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return { activities, loading };
};