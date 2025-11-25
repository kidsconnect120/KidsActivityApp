import { Activity, ActivityType } from '../models/Activity';

// Mock data for demonstration with real image URLs
let activities: Activity[] = [
  {
    id: '1',
    title: 'Art Class at Local Museum',
    description: 'Join us for a fun art class where kids will learn to paint famous masterpieces. We reserve spots for orphans to ensure inclusivity.',
    type: 'class',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    startTime: '10:00',
    endTime: '12:00',
    location: 'City Art Museum',
    organizerId: 'user1',
    participants: ['user2', 'user3'],
    maxParticipants: 10,
    minAge: 5,
    maxAge: 12,
    cost: 2500, // $25.00
    imageUrl: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 3,
    orphanSpotsReserved: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Park Playdate',
    description: 'Casual playdate at Riverside Park. Bring your kids for some outdoor fun! We include orphans in our activities to promote community bonding.',
    type: 'playdate',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    startTime: '15:00',
    endTime: '17:00',
    location: 'Riverside Park Playground',
    organizerId: 'user2',
    participants: ['user1'],
    maxParticipants: 8,
    minAge: 3,
    maxAge: 8,
    cost: 0,
    imageUrl: 'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 2,
    orphanSpotsReserved: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Zoo Field Trip',
    description: 'Educational field trip to the city zoo. Learn about animals from around the world! We prioritize inclusion by reserving spots for orphans.',
    type: 'field_trip',
    date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
    startTime: '09:00',
    endTime: '14:00',
    location: 'City Zoo',
    organizerId: 'user3',
    participants: [],
    maxParticipants: 20,
    minAge: 4,
    maxAge: 10,
    cost: 1500, // $15.00
    imageUrl: 'https://images.unsplash.com/photo-1543629204-9d558b9749d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 3,
    orphanSpotsReserved: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    title: 'Swimming Lessons',
    description: 'Learn to swim with certified instructors in a safe environment. Our program includes orphans to ensure everyone can participate.',
    type: 'sports',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    startTime: '16:00',
    endTime: '17:00',
    location: 'Community Pool',
    organizerId: 'user4',
    participants: ['user1', 'user3'],
    maxParticipants: 6,
    minAge: 4,
    maxAge: 10,
    cost: 2000, // $20.00
    imageUrl: 'https://images.unsplash.com/photo-1530543787849-128d94430c6b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 2,
    orphanSpotsReserved: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    title: 'Cooking Workshop',
    description: 'Kids will learn to make simple, healthy snacks and meals. We believe in inclusive activities and reserve spots for orphans.',
    type: 'class',
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    startTime: '14:00',
    endTime: '16:00',
    location: 'Community Center Kitchen',
    organizerId: 'user5',
    participants: [],
    maxParticipants: 8,
    minAge: 6,
    maxAge: 12,
    cost: 1500, // $15.00
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 3,
    orphanSpotsReserved: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    title: 'Science Experiment Day',
    description: 'Hands-on science experiments that will spark curiosity and wonder in young minds. We ensure orphans are included in our science activities.',
    type: 'class',
    date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 days from now
    startTime: '13:00',
    endTime: '15:00',
    location: 'Science Center',
    organizerId: 'user6',
    participants: ['user2', 'user4'],
    maxParticipants: 12,
    minAge: 7,
    maxAge: 14,
    cost: 3000, // $30.00
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 3,
    orphanSpotsReserved: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '7',
    title: 'Nature Hike Adventure',
    description: 'Explore local trails and learn about plants, animals, and ecosystems in nature. Our hikes are inclusive and welcome orphans to join.',
    type: 'field_trip',
    date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
    startTime: '09:30',
    endTime: '12:30',
    location: 'Mountain Trail Park',
    organizerId: 'user7',
    participants: ['user1', 'user3', 'user5'],
    maxParticipants: 15,
    minAge: 5,
    maxAge: 12,
    cost: 1000, // $10.00
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
    includesOrphans: true,
    orphanSpots: 3,
    orphanSpotsReserved: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Simulate real-time data updates
let listeners: ((activities: Activity[]) => void)[] = [];

export const getAllActivities = (): Promise<Activity[]> => {
  return new Promise<Activity[]>((resolve) => {
    setTimeout(() => {
      resolve([...activities]); // Return a copy of the array
    }, 500); // Simulate network delay
  });
};

export const getActivityById = (id: string): Promise<Activity | undefined> => {
  return new Promise<Activity | undefined>((resolve) => {
    setTimeout(() => {
      const activity = activities.find(activity => activity.id === id);
      resolve(activity ? { ...activity } : undefined); // Return a copy of the object
    }, 500);
  });
};

export const getActivitiesByType = (type: ActivityType): Promise<Activity[]> => {
  return new Promise<Activity[]>((resolve) => {
    setTimeout(() => {
      const filteredActivities = activities.filter(activity => activity.type === type);
      resolve(filteredActivities.map(activity => ({ ...activity }))); // Return copies of the objects
    }, 500);
  });
};

export const createActivity = (activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity> => {
  return new Promise<Activity>((resolve) => {
    setTimeout(() => {
      const newActivity: Activity = {
        ...activity,
        id: `${activities.length + 1}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      activities.push(newActivity);
      notifyListeners();
      resolve(newActivity);
    }, 500);
  });
};

export const updateActivity = (id: string, updates: Partial<Activity>): Promise<Activity | null> => {
  return new Promise<Activity | null>((resolve) => {
    setTimeout(() => {
      const index = activities.findIndex(activity => activity.id === id);
      if (index === -1) {
        resolve(null);
        return;
      }
      
      activities[index] = {
        ...activities[index],
        ...updates,
        updatedAt: new Date(),
      };
      
      notifyListeners();
      resolve(activities[index]);
    }, 500);
  });
};

export const deleteActivity = (id: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      const initialLength = activities.length;
      activities = activities.filter(activity => activity.id !== id);
      notifyListeners();
      resolve(activities.length !== initialLength);
    }, 500);
  });
};

export const joinActivity = (activityId: string, userId: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      const activity = activities.find(a => a.id === activityId);
      if (!activity) {
        resolve(false);
        return;
      }
      
      // Check if user is already registered
      if (activity.participants.includes(userId)) {
        resolve(true);
        return;
      }
      
      // Check if activity is full
      if (activity.participants.length >= activity.maxParticipants) {
        resolve(false);
        return;
      }
      
      activity.participants.push(userId);
      activity.updatedAt = new Date();
      notifyListeners();
      resolve(true);
    }, 500);
  });
};

export const leaveActivity = (activityId: string, userId: string): Promise<boolean> => {
  return new Promise<boolean>((resolve) => {
    setTimeout(() => {
      const activity = activities.find(a => a.id === activityId);
      if (!activity) {
        resolve(false);
        return;
      }
      
      activity.participants = activity.participants.filter(id => id !== userId);
      activity.updatedAt = new Date();
      notifyListeners();
      resolve(true);
    }, 500);
  });
};

// Real-time data subscription
export const subscribeToActivities = (callback: (activities: Activity[]) => void) => {
  listeners.push(callback);
  callback([...activities]); // Send initial data
  return () => {
    listeners = listeners.filter(listener => listener !== callback);
  };
};

// Notify all listeners of data changes
const notifyListeners = () => {
  const activitiesCopy = activities.map(activity => ({ ...activity }));
  listeners.forEach(listener => listener(activitiesCopy));
};

// Simulate real-time updates (for demo purposes)
setInterval(() => {
  // Randomly update some activities to simulate real-time changes
  if (activities.length > 0 && Math.random() > 0.7) {
    const randomIndex = Math.floor(Math.random() * activities.length);
    const activity = activities[randomIndex];
    
    // Randomly add or remove a participant
    if (activity.participants.length < activity.maxParticipants && Math.random() > 0.5) {
      // Add a participant
      const newUser = `user${Math.floor(Math.random() * 100)}`;
      if (!activity.participants.includes(newUser)) {
        activity.participants.push(newUser);
        activity.updatedAt = new Date();
        notifyListeners();
      }
    } else if (activity.participants.length > 0) {
      // Remove a participant
      const randomParticipantIndex = Math.floor(Math.random() * activity.participants.length);
      activity.participants.splice(randomParticipantIndex, 1);
      activity.updatedAt = new Date();
      notifyListeners();
    }
    
    // Randomly update orphan spot reservations
    if (activity.includesOrphans && Math.random() > 0.6) {
      // Randomly change the number of reserved orphan spots
      const maxOrphanSpots = activity.orphanSpots;
      const newReservedSpots = Math.floor(Math.random() * (maxOrphanSpots + 1));
      activity.orphanSpotsReserved = newReservedSpots;
      activity.updatedAt = new Date();
      notifyListeners();
    }
  }
}, 10000); // Every 10 seconds