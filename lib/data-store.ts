import { addDoc, collection, serverTimestamp, doc, setDoc, updateDoc, increment, query, where, getDocs, orderBy, getDoc, limit } from "firebase/firestore"
import { db, isFirestoreEnabled } from "@/lib/firebase"

// Basic shapes to keep Firestore writes consistent with current app data
export interface AuthEventData {
  email: string
  mode: "login" | "signup"
  timestamp?: Date
}

export interface AssessmentRecord {
  id: string
  pcl5Scores: { [key: number]: number }
  pcl5TotalScore: number
  narrative: string
  riskScore: string | number
  riskLevel?: string
  narrativeAnalysis?: any
  aiAnalysisDetails?: any
  date: string
  userId: string | null
}

export interface ContactMessage {
  name: string
  email: string
  subject: string
  message: string
}

async function safeAddDoc(path: string, data: any) {
  if (!isFirestoreEnabled || !db) {
    // Firestore not configured yet – safely skip write
    if (process.env.NODE_ENV === "development") {
      console.info(`[Firestore disabled] Skipping write to "${path}"`, data)
    }
    return
  }

  try {
    await addDoc(collection(db, path), {
      ...data,
      createdAt: serverTimestamp(),
    })
  } catch (error) {
    console.error(`Failed to write to Firestore collection "${path}"`, error)
  }
}

export async function saveAuthEvent(event: AuthEventData) {
  return safeAddDoc("authEvents", {
    email: event.email,
    mode: event.mode,
    occurredAt: event.timestamp ?? new Date(),
  })
}

export async function saveAssessmentRecord(assessment: AssessmentRecord): Promise<string> {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Skipping assessment save", assessment)
    }
    throw new Error("Firestore is not enabled")
  }

  try {
    // Exclude 'id' from the data sent to Firestore to avoid duplication/overwriting
    // when fetching back (since we use doc.id as the canonical id)
    const { id, ...dataToSave } = assessment
    const docRef = await addDoc(collection(db, "assessments"), {
      ...dataToSave,
      timestamp: serverTimestamp(),
      createdAt: serverTimestamp(),
    })
    console.log("Assessment saved to Firestore:", docRef.id)
    return docRef.id // Return the Firestore document ID
  } catch (error) {
    console.error("Failed to save assessment to Firestore", error)
    throw error
  }
}

export async function saveContactMessage(message: ContactMessage) {
  return safeAddDoc("contacts", message)
}

// User management functions
export interface UserData {
  uid: string
  name: string
  email: string
  totalAssessments: number
  country?: string
}

export async function createUser(userData: UserData) {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Skipping user creation", userData)
    }
    return
  }

  try {
    await setDoc(doc(db, "users", userData.uid), {
      name: userData.name,
      email: userData.email,
      totalAssessments: userData.totalAssessments,
      country: userData.country || "Global",
      createdAt: serverTimestamp(),
    })
    console.log("User document created in Firestore:", userData.uid)
  } catch (error) {
    console.error("Failed to create user document in Firestore", error)
    throw error
  }
}

export async function fetchUserProfile(userId: string): Promise<UserData | null> {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Skipping user profile fetch", userId)
    }
    return null
  }

  try {
    const userDoc = await getDoc(doc(db, "users", userId))
    if (userDoc.exists()) {
      const data = userDoc.data()
      return {
        uid: userDoc.id,
        ...data,
      } as UserData
    }
    return null
  } catch (error) {
    console.error("Failed to fetch user profile document:", error)
    return null
  }
}

export async function incrementUserAssessmentCount(userId: string) {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Skipping assessment count increment for user:", userId)
    }
    return
  }

  const userRef = doc(db, "users", userId)
  try {
    // Try to update the document (increment)
    await updateDoc(userRef, { totalAssessments: increment(1) })
    console.log("Incremented assessment count for user:", userId)
  } catch (error: any) {
    // If update fails (e.g., document doesn't exist), create/merge with count 1
    // This handles the case where the user document wasn't created during signup
    try {
      await setDoc(userRef, { totalAssessments: 1 }, { merge: true })
      console.log("Set initial assessment count for user:", userId)
    } catch (createError) {
      console.error("Failed to update/create user document:", createError)
      // Don't throw - this is a non-critical operation
    }
  }
}

// Fetch assessments for a user
export async function fetchUserAssessments(userId: string): Promise<AssessmentRecord[]> {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Returning empty assessments array for user:", userId)
    }
    return []
  }

  try {
    const assessmentsRef = collection(db, "assessments")
    const q = query(
      assessmentsRef,
      where("userId", "==", userId),
      orderBy("timestamp", "desc")
    )
    const querySnapshot = await getDocs(q)

    const assessments: AssessmentRecord[] = []
    querySnapshot.forEach((doc) => {
      const data = doc.data()
      assessments.push({
        ...data,
        id: doc.id,
      } as AssessmentRecord)
    })

    return assessments
  } catch (error) {
    console.error("Failed to fetch assessments from Firestore", error)
    return []
  }
}

// Fetch a single assessment by ID
export async function fetchAssessmentById(assessmentId: string, userId: string): Promise<AssessmentRecord | null> {
  if (!isFirestoreEnabled || !db) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Firestore disabled] Returning null for assessment:", assessmentId)
    }
    return null
  }

  try {
    // First try to get by document ID (Firestore auto-generated ID)
    const assessmentRef = doc(db, "assessments", assessmentId)
    const assessmentDoc = await getDoc(assessmentRef)

    if (assessmentDoc.exists()) {
      const data = assessmentDoc.data()
      // Verify it belongs to the user
      if (data.userId === userId) {
        return {
          ...data,
          id: assessmentDoc.id,
        } as AssessmentRecord
      }
    }

    // If not found by document ID, try finding by id field (for backward compatibility with numeric IDs)
    const assessmentsRef = collection(db, "assessments")
    const q = query(
      assessmentsRef,
      where("id", "==", assessmentId),
      where("userId", "==", userId)
    )
    const querySnapshot = await getDocs(q)

    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0]
      const data = doc.data()
      return {
        ...data,
        id: doc.id,
      } as AssessmentRecord
    }

    // If still not found and assessmentId looks numeric, fetch user's latest assessment as fallback
    if (assessmentId && /^\d+$/.test(assessmentId)) {
      const latestQ = query(
        assessmentsRef,
        where("userId", "==", userId),
        orderBy("timestamp", "desc"),
        limit(1)
      )
      const latestSnapshot = await getDocs(latestQ)

      if (!latestSnapshot.empty) {
        const latestDoc = latestSnapshot.docs[0]
        const latestData = latestDoc.data()
        return {
          ...latestData,
          id: latestDoc.id,
        } as AssessmentRecord
      }
    }

    return null
  } catch (error) {
    console.error("Failed to fetch assessment from Firestore", error)
    return null
  }
}


