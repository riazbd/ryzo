import { collection, addDoc, query, where, orderBy, getDocs, onSnapshot } from 'firebase/firestore';
import { db } from './config';
import { UrgeEvent } from '../../types/habit';

export async function logUrge(
  uid: string,
  habitId: string,
  intensity: number,
  trigger: string | null,
  resisted: boolean,
): Promise<string> {
  const ref = await addDoc(collection(db, 'users', uid, 'urgeEvents'), {
    habitId,
    loggedAt: new Date().toISOString(),
    intensity,
    trigger,
    resisted,
  });
  return ref.id;
}

export function subscribeToUrgeEvents(uid: string, onChange: (events: UrgeEvent[]) => void): () => void {
  const q = query(
    collection(db, 'users', uid, 'urgeEvents'),
    orderBy('loggedAt', 'desc'),
  );
  return onSnapshot(q, snap => {
    onChange(snap.docs.map(d => ({ ...d.data(), id: d.id } as UrgeEvent)));
  });
}
