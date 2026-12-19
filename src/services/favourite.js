import { doc, onSnapshot, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '../firebase.js'

// Live listener for favourites/{uid}
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data().itemIds ?? []) : [])
    },
    onError,
  )
}

// Create the doc on first toggle with { merge: true }, and add/remove one item ID
export function toggleFavourite(uid, itemId, isFav) {
  return setDoc(
    doc(db, 'favourites', uid),
    { itemIds: isFav ? arrayRemove(itemId) : arrayUnion(itemId) },
    { merge: true },
  )
}