import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'

export async function createTicket(title: string, description: string, priority = 'medium') {
  const user = auth.currentUser
  if (!user) throw new Error('User not logged in')

  const docRef = await addDoc(collection(db, 'tickets'), {
    title,
    description,
    status: 'open',
    priority,
    creatorUid: user.uid,
    createdAt: serverTimestamp(),
  })

  return docRef.id
}
