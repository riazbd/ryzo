import { collection, addDoc, query, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db } from './config';
import { UnlockedAchievement } from '../../types/achievement';

export function subscribeToAchievements(uid: string, onChange: (achievements: UnlockedAchievement[]) => void): () => void {
  const q = query(collection(db, 'users', uid, 'achievements'), orderBy('unlockedAt', 'desc'));
  return onSnapshot(q, snap => {
    onChange(snap.docs.map(d => ({ ...d.data(), id: d.id } as UnlockedAchievement)));
  });
}

export async function unlockAchievement(uid: string, achievementId: string, habitId: string | null): Promise<void> {
  await addDoc(collection(db, 'users', uid, 'achievements'), {
    id: achievementId,
    habitId,
    unlockedAt: new Date().toISOString(),
    seen: false,
  });
}

export async function markAchievementSeen(uid: string, docId: string): Promise<void> {
  await updateDoc(doc(db, 'users', uid, 'achievements', docId), { seen: true });
}
