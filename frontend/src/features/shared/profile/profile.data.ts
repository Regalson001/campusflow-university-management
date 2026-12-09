
import type {
  CampusProfile,
  ProfileActivity,
} from "./profile.types";

export const DEMO_PROFILE: CampusProfile = {
  id: "campusflow-demo-user",
  role: "student",
  firstName: "Alex",
  lastName: "Morgan",
  email: "alex.morgan@campusflow.demo",
  phone: "+254 700 000 000",
  avatarUrl: "",
  department: "School of Computing",
  programme: "Bachelor of Science in Computer Science",
  registrationNumber: "CF/DEMO/001",
  staffNumber: "",
  jobTitle: "",
  bio: "Student at CampusFlow University.",
  location: "Kenya",
  website: "",
  joinedAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const DEMO_PROFILE_ACTIVITY: ProfileActivity[] = [
  {
    id: "activity-1",
    title: "Profile created",
    description: "Your CampusFlow profile was created.",
    timestamp: new Date().toISOString(),
    type: "account",
  },
  {
    id: "activity-2",
    title: "Security settings reviewed",
    description: "Your account security settings are available.",
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    type: "security",
  },
];
