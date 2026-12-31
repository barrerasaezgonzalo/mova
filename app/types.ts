export interface Task {
  id: string;
  title: string;
  featured: boolean;
  dueDate: string | null;
  note: string;
  completed: boolean;
  quadrant: QuadrantId;
  attachmentUrl: string | null;
}

export type InsightsMap = Record<QuadrantId, string>;
export type LoadingMap = Record<QuadrantId, boolean>;

export interface SerializedTaskPayload {
  id: string;
  title: string;
  quadrant: QuadrantId;
  completed: boolean;
  featured: boolean;
  dueDate: string | null;
}

export interface InsightsResponse {
  insight?: string;
  error?: string;
}

export interface ImproveNoteRequest {
  title?: unknown;
  dueDate?: unknown;
  featured?: unknown;
  note?: unknown;
}

export interface GroqChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

export type QuadrantId = "INBOX" | "ACTION" | "QUEUED";

interface RawTaskPayload {
  id?: unknown;
  title?: unknown;
  quadrant?: unknown;
  completed?: unknown;
  featured?: unknown;
  dueDate?: unknown;
}

export interface TaskPayload {
  id: string;
  title: string;
  quadrant: QuadrantId;
  completed: boolean;
  featured: boolean;
  dueDate: string | null;
}

export interface QuadrantInsightsRequest {
  quadrant?: unknown;
  tasks?: RawTaskPayload[];
}

export interface DatabaseTask {
  id: string;
  user_id: string;
  title: string;
  featured: boolean;
  due_date: string | null;
  note: string;
  completed: boolean;
  quadrant: string;
  attachment_url: string | null;
}

export interface ReferenceNotePayload {
  userId: string;
  title: string;
  content: string;
  category: "reference";
  featured: boolean;
}


export interface UseAttachmentProps {
  userId: string | null;
  editingTask: Task | null;
  setEditingTask: (task: Task | null) => void;
}

export interface UseDragDropProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setTasksError: (error: string | null) => void;
}

export interface UseNoteImproverProps {
  editingTask: Task | null;
  setEditingTask: (task: Task | null) => void;
}

export interface UseTaskEditorProps {
  userId: string | null;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setTasksError: (error: string | null) => void;
  expandedTaskId: string | null;
  setExpandedTaskId: (id: string | null) => void;
}