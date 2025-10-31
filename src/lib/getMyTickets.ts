import { collection, getDocs, query, where } from 'firebase/firestore'
import { auth, db } from './firebase'

export async function getMyTickets() {
  const user = auth.currentUser
  if (!user) return []

  const q = query(collection(db, 'tickets'), where('creatorUid', '==', user.uid))
  const snap = await getDocs(q)
  return snap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
}
