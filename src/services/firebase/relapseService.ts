import { collection, addDoc, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from './config';
import { Relapse } from '../../types/habit';

export async function logRelapse(
  uid: string,
  habitId: string,
  note: string | null,
  previousDaysClean: number,
): Promise<string> {
  const ref = await addDoc(collection(db, 'users', uid, 'relapses'), {
    habitId,
    occurredAt: new Date().toISOString(),
    note,
    previousDaysClean,
  });
  return ref.id;
}

export async function getRelapsesForHabit(uid: string, habitId: string): Promise<Relapse[]> {
  const q = query(
    collection(db, 'users', uid, 'relapses'),
    where('habitId', '==', habitId),
    orderBy('occurredAt', 'desc'),
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ ...d.data(), id: d.id } as Relapse));
}
