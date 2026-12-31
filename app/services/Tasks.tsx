import { supabase } from "../lib/supabaseClient";
import { DatabaseTask, QuadrantId, ReferenceNotePayload, Task } from "../types";

function toDbQuadrant(value: string): string {
  const normalized = value.trim().toLowerCase();

  if (normalized === "action" || normalized === "do") return "action";

  if (["inbox", "queued"].includes(normalized)) {
    return normalized;
  }

  return "inbox";
}

function fromDbQuadrant(value: string): QuadrantId {
  const normalized = value.trim().toLowerCase();

  if (normalized === "action" || normalized === "do") {
    return "ACTION";
  }

  if (normalized === "queued") return "QUEUED";

  return "INBOX";
}

function mapTask(data: DatabaseTask): Task {
  return {
    id: data.id,
    title: data.title,
    featured: data.featured,
    dueDate: data.due_date ?? null,
    note: data.note,
    completed: data.completed,
    quadrant: fromDbQuadrant(data.quadrant),
    attachmentUrl: data.attachment_url ?? null,
  };
}

function formatSupabaseError(error: {
  message?: string;
  code?: string;
  details?: string;
  hint?: string;
}): Error {
  const parts = [
    error.code ? `[${error.code}]` : null,
    error.message ?? "Supabase request failed",
    error.details ? `details: ${error.details}` : null,
    error.hint ? `hint: ${error.hint}` : null,
  ].filter((part): part is string => Boolean(part));

  return new Error(parts.join(" | "));
}

export async function getTasks(): Promise<Task[]> {
  const { data, error } = await supabase
    .from("mv_tasks")
    .select("*")
    .order("due_date", { ascending: true, nullsFirst: false })
    .order("featured", { ascending: false, nullsFirst: false })
    .order("updated_at", { ascending: false });

  if (error) throw formatSupabaseError(error);

  return (data as DatabaseTask[]).map(mapTask);
}

export async function createTask(
  userId: string,
  task: Omit<Task, "id">,
): Promise<Task> {
  const { data, error } = await supabase
    .from("mv_tasks")
    .insert({
      user_id: userId,
      title: task.title,
      featured: task.featured,
      due_date: task.dueDate || null,
      note: task.note,
      completed: task.completed,
      quadrant: toDbQuadrant(task.quadrant),
    })
    .select("*")
    .single();

  if (error) throw formatSupabaseError(error);

  return mapTask(data as DatabaseTask);
}

export async function updateTask(task: Task): Promise<void> {
  const { error } = await supabase
    .from("mv_tasks")
    .update({
      title: task.title,
      featured: task.featured,
      due_date: task.dueDate || null,
      note: task.note,
      completed: task.completed,
      quadrant: toDbQuadrant(task.quadrant),
      attachment_url: task.attachmentUrl ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", task.id);

  if (error) throw formatSupabaseError(error);
}

export async function uploadAttachment(
  userId: string,
  taskId: string,
  file: File,
): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `public/${userId}/${taskId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("barrerasaez")
    .upload(path, file, { upsert: true });

  if (error) throw formatSupabaseError(error);

  const { data } = supabase.storage.from("barrerasaez").getPublicUrl(path);

  return data.publicUrl;
}

export async function deleteAttachment(attachmentUrl: string): Promise<void> {
  const marker = "/object/public/barrerasaez/";
  const idx = attachmentUrl.indexOf(marker);
  if (idx === -1) return;
  const path = attachmentUrl.slice(idx + marker.length);

  const { error } = await supabase.storage.from("barrerasaez").remove([path]);
  if (error) throw formatSupabaseError(error);
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase.from("mv_tasks").delete().eq("id", id);

  if (error) throw formatSupabaseError(error);
}

export async function insertReferenceNote(
  payload: ReferenceNotePayload,
): Promise<void> {
  const { error } = await supabase.from("ws_notes").insert({
    user_id: payload.userId,
    title: payload.title,
    content: payload.content,
    category: payload.category,
    featured: payload.featured,
  });

  if (error) {
    throw error;
  }
}
