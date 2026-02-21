export interface User {
  id: string;
  username: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  credibilityScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Animation' | 'Editing' | 'Music' | 'Writing' | 'Design' | 'Programming' | '3D';
  level: number;
  experiencePoints: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  userId: string;
  mediaUrls: string[];
  skillCategory: Skill['category'];
  complexityScore: number;
  status: 'Draft' | 'Locked' | 'Published' | 'Archived';
  submissionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CredibilityNode {
  id: string;
  projectId: string;
  parentId?: string;
  type: 'Claim' | 'Support' | 'Counter';
  content: string;
  authorId: string;
}
