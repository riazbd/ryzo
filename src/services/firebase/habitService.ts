import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, serverTimestamp, writeBatch,
} from 'firebase/firestore';
import { db } from './config';
import { Habit, CreateHabitInput, HabitStats } from '../../types/habit';

const defaultStats = (): HabitStats => ({
  currentStreak: 0,
  bestStreak: 0,
  totalCompletions: 0,
  completionRate30d: 0,
  lastCompletedDate: null,
  daysClean: 0,
  cleanSince: null,
  totalRelapses: 0,
  totalUrgeEvents: 0,
});

export function subscribeToHabits(uid: string, onChange: (habits: Habit[]) => void): () => void {
  const q = query(collection(db, 'users', uid, 'habits'), orderBy('order', 'asc'));
  return onSnapshot(q, snap => {
    const habits = snap.docs.map(d => ({ ...d.data(), id: d.id } as Habit));
    onChange(habits);
  });
}

export async function addHabit(uid: string, input: CreateHabitInput): Promise<string> {
  const now = new Date().toISOString();
  const ref = await addDoc(collection(db, 'users', uid, 'habits'), {
    ...input,
    uid,
    archivedAt: null,
    createdAt: now,
    updatedAt: now,
    stats: defaultStats(),
  });
  return ref.id;
}

export async function updateHabit(uid: string, id: string, patch: Partial<Habit>): Promise<void> {
  await updateDoc(doc(db, 'users', uid, 'habits', id), {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteHabit(uid: string, id: string): Promise<void> {
  await deleteDoc(doc(db, 'users', uid, 'habits', id));
}

export async function archiveHabit(uid: string, id: string): Promise<void> {
  await updateDoc(doc(db, 'users', uid, 'habits', id), {
    archivedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export async function updateHabitStats(uid: string, id: string, stats: Partial<HabitStats>): Promise<void> {
  const snap = await import('firebase/firestore').then(m =>
    m.getDoc(doc(db, 'users', uid, 'habits', id)),
  );
  const current = snap.data()?.stats ?? defaultStats();
  await updateDoc(doc(db, 'users', uid, 'habits', id), {
    stats: { ...current, ...stats },
    updatedAt: new Date().toISOString(),
  });
}

export async function reorderHabits(uid: string, orderedIds: string[]): Promise<void> {
  const batch = writeBatch(db);
  orderedIds.forEach((id, index) => {
    batch.update(doc(db, 'users', uid, 'habits', id), { order: index });
  });
  await batch.commit();
}
