import {
  collection, doc, addDoc, deleteDoc, query,
  where, orderBy, onSnapshot, getDocs,
} from 'firebase/firestore';
import { db } from './config';
import { Completion } from '../../types/habit';
import { format, subDays } from 'date-fns';

export function subscribeToCompletions(uid: string, onChange: (completions: Completion[]) => void): () => void {
  const ninetyDaysAgo = format(subDays(new Date(), 90), 'yyyy-MM-dd');
  const q = query(
    collection(db, 'users', uid, 'completions'),
    where('date', '>=', ninetyDaysAgo),
    orderBy('date', 'desc'),
  );
  return onSnapshot(q, snap => {
    const completions = snap.docs.map(d => ({ ...d.data(), id: d.id } as Completion));
    onChange(completions);
  });
}

export async function addCompletion(uid: string, habitId: string, date: string, note?: string, mood?: number): Promise<string> {
  const ref = await addDoc(collection(db, 'users', uid, 'completions'), {
    habitId,
    date,
    completedAt: new Date().toISOString(),
    note: note ?? null,
    mood: mood ?? null,
  });
  return ref.id;
}

export async function removeCompletion(uid: string, completionId: string): Promise<void> {
  await deleteDoc(doc(db, 'users', uid, 'completions', completionId));
}

export async function getCompletionsForHabit(uid: string, habitId: string): Promise<Completion[]> {
  const q = query(
    collection(db, 'users', uid, 'completions'),
    where('habitId', '==', habitId),
    orderBy('date', 'asc'),
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ ...d.data(), id: d.id } as Completion));
}
