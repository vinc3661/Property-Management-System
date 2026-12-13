
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  getDoc,
  query,
  where,
  serverTimestamp,
  runTransaction,
} from "firebase/firestore";

import { getAuth } from "firebase/auth";

import type { Payment } from "../types/Payment";
import type { Tenant } from "../types/Tenant";
import type { Property } from "../types/Property";
import type { UserProfile } from "../types/UserProfile";
import type { PropertyTenantImport } from "../types/propertyTenantImport";

import { supabase } from "./supabase";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

console.log("Firebase project:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

const PROPERTY_COLLECTION = "properties";
const TENANT_COLLECTION = "tenants";
const PROFILE_COLLECTION = "profiles";
const APPLICATION_COLLECTION = "applicants";
const PAYMENT_COLLECTION = "payments";


function normalizeHouseNumber(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function createPropertyId(
  landlordId: string,
  houseNumber: string
): string {
  return `${encodeURIComponent(landlordId)}__${encodeURIComponent(
    normalizeHouseNumber(houseNumber)
  )}`;
}

async function checkLegacyPropertyDuplicate(
  landlordId: string,
  houseNumber: string
): Promise<void> {
  const propertiesQuery = query(
    collection(db, PROPERTY_COLLECTION),
    where("landlordId", "==", landlordId)
  );

  const existingProperties = await getDocs(propertiesQuery);

  const normalizedHouseNumber = normalizeHouseNumber(houseNumber);

  const duplicate = existingProperties.docs.some(
    (propertyDoc) =>
      normalizeHouseNumber(propertyDoc.data().houseNumber ?? "") ===
      normalizedHouseNumber
  );

  if (duplicate) {
    throw new Error(
      `House ${houseNumber} already exists in your properties.`
    );
  }
}


export async function addTenantToCloud(
  landlordId: string,
  tenantData: Omit<Tenant, "id" | "landlordId">
): Promise<Tenant> {
  try {
    const tenantCollection = collection(db, TENANT_COLLECTION);

    console.log("About to save tenant:", tenantData);

    const docRef = await addDoc(tenantCollection, {
      ...tenantData,
      landlordId,
    });

    console.log("Tenant saved with ID:", docRef.id);

    return {
      ...tenantData,
      id: docRef.id,
      landlordId,
    };
  } catch (error) {
    console.error("Failed to add tenant to the database:", error);
    throw error;
  }
}

export async function updateTenantsInCloud(
  id: string,
  updates: Partial<Omit<Tenant, "id" | "landlordId">>
): Promise<void> {
  try {
    const tenantDocument = doc(db, TENANT_COLLECTION, id);

    await updateDoc(tenantDocument, updates);
  } catch (error) {
    console.error("Failed to update tenant:", error);
    throw error;
  }
}

export async function deleteTenantFromCloud(
  id: string
): Promise<void> {
  try {
    const tenantDocument = doc(db, TENANT_COLLECTION, id);

    await deleteDoc(tenantDocument);
  } catch (error) {
    console.error("Failed to delete tenant from the cloud:", error);
    throw error;
  }
}

export function subscribeToTenants(
  landlordId: string,
  onDataUpdate: (tenants: Tenant[]) => void
): () => void {
  const tenantQuery = query(
    collection(db, TENANT_COLLECTION),
    where("landlordId", "==", landlordId)
  );

  return onSnapshot(tenantQuery, (snapshot) => {
    const tenants: Tenant[] = snapshot.docs.map((tenantDoc) => ({
      ...(tenantDoc.data() as Omit<Tenant, "id">),
      id: tenantDoc.id,
    }));

    onDataUpdate(tenants);
  });
}

export async function getTenantsFromCloud(
  landlordId: string
): Promise<Tenant[]> {
  try {
    const tenantQuery = query(
      collection(db, TENANT_COLLECTION),
      where("landlordId", "==", landlordId)
    );

    const querySnapshot = await getDocs(tenantQuery);

    return querySnapshot.docs.map((tenantDoc) => ({
      ...(tenantDoc.data() as Omit<Tenant, "id">),
      id: tenantDoc.id,
    }));
  } catch (error) {
    console.error("Failed to get tenants from cloud:", error);
    throw error;
  }
}

export async function addPropertiesToCloud(
  landlordId: string,
  propertyData: Omit<Property, "id" | "landlordId">
): Promise<Property> {
  try {
    if (!propertyData.houseNumber.trim()) {
      throw new Error("House number is required.");
    }

    await checkLegacyPropertyDuplicate(
      landlordId,
      propertyData.houseNumber
    );

    
    const propertyRef = doc(
      db,
      PROPERTY_COLLECTION,
      createPropertyId(landlordId, propertyData.houseNumber)
    );

    await runTransaction(db, async (transaction) => {
      const existingProperty = await transaction.get(propertyRef);

      if (existingProperty.exists()) {
        throw new Error(
          `House ${propertyData.houseNumber} already exists.`
        );
      }

      transaction.set(propertyRef, {
        ...propertyData,
        houseNumber: propertyData.houseNumber.trim(),
        landlordId,
      });
    });

    console.log("Property added with ID:", propertyRef.id);

    return {
      ...propertyData,
      id: propertyRef.id,
      landlordId,
    };
  } catch (error) {
    console.error("Failed to add property to cloud:", error);
    throw error;
  }
}

export async function updatePropertiesInCloud(
  id: string,
  updates: Partial<Omit<Property, "id" | "landlordId">>
): Promise<void> {
  try {
    const propertyDocument = doc(db, PROPERTY_COLLECTION, id);

    await updateDoc(propertyDocument, updates);
  } catch (error) {
    console.error("Failed to update property:", error);
    throw error;
  }
}

export async function deletePropertyFromCloud(
  id: string
): Promise<void> {
  try {
    const propertyDocument = doc(db, PROPERTY_COLLECTION, id);

    await deleteDoc(propertyDocument);
  } catch (error) {
    console.error("Failed to delete property in cloud:", error);
    throw error;
  }
}

export async function getPropertiesFromCloud(
  landlordId: string
): Promise<Property[]> {
  try {
    const propertyQuery = query(
      collection(db, PROPERTY_COLLECTION),
      where("landlordId", "==", landlordId)
    );

    const querySnapshot = await getDocs(propertyQuery);

    return querySnapshot.docs.map((propertyDoc) => ({
      ...(propertyDoc.data() as Omit<Property, "id">),
      id: propertyDoc.id,
    }));
  } catch (error) {
    console.error("Failed to retrieve property data:", error);
    throw new Error("Failed to get properties.");
  }
}

export function subscribeToProperties(
  landlordId: string,
  onDataUpdate: (properties: Property[]) => void
): () => void {
  const propertiesQuery = query(
    collection(db, PROPERTY_COLLECTION),
    where("landlordId", "==", landlordId)
  );

  return onSnapshot(propertiesQuery, (snapshot) => {
    const properties: Property[] = snapshot.docs.map((propertyDoc) => ({
      ...(propertyDoc.data() as Omit<Property, "id">),
      id: propertyDoc.id,
    }));

    onDataUpdate(properties);
  });
}


export async function setUserProfile(
  id: string,
  profile: UserProfile
) {
  try {
    const docRef = doc(db, PROFILE_COLLECTION, id);

    console.log("Authenticated UID:", id);
    console.log("Profile being saved:", profile);
    console.log("Auth email:", auth.currentUser?.email);

    await setDoc(docRef, {
      email: profile.email,
      role: profile.role,
      name: profile.name,
      landlordId: profile.landlordId,
      phoneNumber: profile.phoneNumber,
    });

    console.log("User profile set:", docRef.id);

    return {
      ...profile,
      id: docRef.id,
    };
  } catch (error) {
    console.error("Failed to set user profile:", error);
    throw error;
  }
}

export async function getUserProfile(
  id: string
): Promise<UserProfile | null> {
  try {
    const docRef = doc(db, PROFILE_COLLECTION, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      console.log("User profile not found:", docRef.id);
      return null;
    }

    console.log("User profile retrieved:", docRef.id);

    return {
      ...docSnap.data(),
      id: docSnap.id,
    } as UserProfile;
  } catch (error) {
    console.error("Failed to get user profile:", error);
    throw error;
  }
}


export async function submitLandlordApplication(
  propertyName: string,
  propertyAddress: string,
  ownershipDocument: File
): Promise<void> {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("You must have a signed-in user account.");
  }

  const token = await user.getIdToken(true);

  console.log("Firebase authentication diagnostics:", {
    uid: user.uid,
    emailVerified: user.emailVerified,
    provider: user.providerData.map(
      (provider) => provider.providerId
    ),
  });

  if (!token) {
    throw new Error("No Firebase ID token was obtained.");
  }

  const formData = new FormData();

  formData.append("propertyAddress", propertyAddress);
  formData.append("ownershipDocument", ownershipDocument);

  const { error, data } = await supabase.functions.invoke<{
    uid: string;
    documentPath: string;
  }>("submit-landlord-application", {
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (error) {
    console.error("Supabase function failed:", error);
    throw new Error(error.message);
  }

  if (!data?.documentPath || data.uid !== user.uid) {
    throw new Error("Invalid response from document upload service.");
  }

  const applicationRef = doc(
    collection(db, APPLICATION_COLLECTION)
  );

  await setDoc(applicationRef, {
    applicantId: user.uid,
    propertyAddress,
    propertyName,
    documentPath: data.documentPath,
    documentFileName: ownershipDocument.name,
    submittedAt: serverTimestamp(),
    status: "pending",
  });
}


export async function recordPayment(
  landlordId: string,
  paymentData: Omit<Payment, "id" | "landlordId" | "createdAt">
): Promise<Payment> {
  try {
   const paymentToSave = {
  tenantId: paymentData.tenantId,
  landlordId,
  houseNumber: paymentData.houseNumber,
  amount: paymentData.amount,
  paymentDate: paymentData.paymentDate,
  month: paymentData.rentMonth,
  status: "pending",
  createdAt: serverTimestamp(),
};

    const docRef = await addDoc(
      collection(db, PAYMENT_COLLECTION),
      paymentToSave
    );
console.log("Payment tenantId:", paymentToSave.tenantId);
console.log("Expected tenantId:", "V39n0Dj42QmP30LpMVaf");
    console.log("Payment recorded successfully:", docRef.id);

    return {
      ...paymentData,
      landlordId,
      status: "pending",
      createdAt: new Date().toISOString(),
      id: docRef.id,
    };
  } catch (error) {
    console.error("Failed to record payment:", error);
    throw error;
  }
}

export function subscribeToPayments(
  landlordId: string,
  onDataUpdate: (payments: Payment[]) => void
): () => void {
  const paymentQuery = query(
    collection(db, PAYMENT_COLLECTION),
    where("landlordId", "==", landlordId)
  );

  return onSnapshot(
    paymentQuery,
    (snapshot) => {
      const payments: Payment[] = snapshot.docs.map((paymentDoc) => {
        const data = paymentDoc.data();

        return {
          ...data,
          rentMonth: data.month,
          id: paymentDoc.id,
        } as Payment;
      });

      onDataUpdate(payments);
    },
    (error) => {
      console.error("Failed to subscribe to payments:", error);
    }
  );
}

export async function updatePaymentStatus(
  paymentId: string,
  status: Payment["status"]
): Promise<void> {
  try {
    const paymentDocument = doc(
      db,
      PAYMENT_COLLECTION,
      paymentId
    );

    await updateDoc(paymentDocument, { status });
  } catch (error) {
    console.error("Failed to update payment status:", error);
    throw error;
  }
}


export async function importPropertiesAndTenants(
  landlordId: string,
  records: PropertyTenantImport[]
): Promise<void> {
  if (!landlordId.trim()) {
    throw new Error("Landlord ID is missing.");
  }

  if (!records.length) {
    throw new Error("No records provided for import.");
  }

  

  const houseNumbers = records.map((record) =>
    normalizeHouseNumber(record.houseNumber)
  );

  
  if (new Set(houseNumbers).size !== houseNumbers.length) {
    throw new Error("Your file contains duplicate house numbers.");
  }

  let totalWrites = 0;

  for (const record of records) {
    const houseNumber = record.houseNumber?.trim();
    const tenantName = record.tenantName?.trim();

    if (
      !houseNumber ||
      !tenantName ||
      !Number.isFinite(record.rentAmount) ||
      record.rentAmount <= 0
    ) {
      throw new Error(
        `Invalid property or tenant information for house ${record.houseNumber}.`
      );
    }

    if (
      !["paid", "pending", "unpaid"].includes(record.paymentStatus)
    ) {
      throw new Error(
        `Invalid payment status for house ${houseNumber}.`
      );
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(record.leaseStart) ||
      Number.isNaN(Date.parse(record.leaseStart))
    ) {
      throw new Error(
        `Invalid lease start date for house ${houseNumber}.`
      );
    }

    if (
      record.paymentStatus === "paid" &&
      (
        record.amountPaid === undefined ||
        !Number.isFinite(record.amountPaid) ||
        record.amountPaid <= 0 ||
        !record.paymentDate ||
        !record.rentMonth
      )
    ) {
      throw new Error(
        `Payment details are required for paid tenant in house ${houseNumber}.`
      );
    }

    if (
      record.amountPaid !== undefined &&
      record.paymentStatus !== "paid"
    ) {
      throw new Error(
        `Payment status must be paid for house ${houseNumber}.`
      );
    }

    if (
      record.paymentDate &&
      (
        !/^\d{4}-\d{2}-\d{2}$/.test(record.paymentDate) ||
        Number.isNaN(Date.parse(record.paymentDate))
      )
    ) {
      throw new Error(
        `Invalid payment date for house ${houseNumber}.`
      );
    }

    if (
      record.rentMonth &&
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(record.rentMonth)
    ) {
      throw new Error(
        `Invalid rent month for house ${houseNumber}. Use YYYY-MM.`
      );
    }

    totalWrites += record.amountPaid !== undefined ? 3 : 2;
  }

  
  if (totalWrites > 500) {
    throw new Error(
      "Import exceeds Firestore's 500-write limit. Split the file into smaller imports."
    );
  }

  const propertiesQuery = query(
    collection(db, PROPERTY_COLLECTION),
    where("landlordId", "==", landlordId)
  );

  const existingProperties = await getDocs(propertiesQuery);

  const existingHouseNumbers = new Set(
    existingProperties.docs.map((propertyDoc) =>
      normalizeHouseNumber(propertyDoc.data().houseNumber ?? "")
    )
  );

  for (const houseNumber of houseNumbers) {
    if (existingHouseNumbers.has(houseNumber)) {
      throw new Error(
        `House ${houseNumber} already exists in your properties.`
      );
    }
  }

  const propertyRefs = records.map((record) =>
    doc(
      db,
      PROPERTY_COLLECTION,
      createPropertyId(landlordId, record.houseNumber)
    )
  );

  const tenantRefs = records.map(() =>
    doc(collection(db, TENANT_COLLECTION))
  );

  const paymentRefs = records.map((record) =>
    record.amountPaid !== undefined
      ? doc(collection(db, PAYMENT_COLLECTION))
      : null
  );

  await runTransaction(db, async (transaction) => {
  
    const existingDocs = await Promise.all(
      propertyRefs.map((propertyRef) =>
        transaction.get(propertyRef)
      )
    );

    const duplicateIndex = existingDocs.findIndex(
      (snapshot) => snapshot.exists()
    );

    if (duplicateIndex !== -1) {
      throw new Error(
        `House ${records[duplicateIndex].houseNumber} already exists. Another request may have added it.`
      );
    }


    records.forEach((record, index) => {
      
      transaction.set(propertyRefs[index], {
        houseNumber: record.houseNumber.trim(),
        rentAmount: record.rentAmount,
        status: "occupied",
        landlordId,
      });

      
      transaction.set(tenantRefs[index], {
        name: record.tenantName.trim(),
        propertyId: propertyRefs[index].id,
        houseNumber: record.houseNumber.trim(),
        paymentStatus: record.paymentStatus,
        leaseStart: record.leaseStart,
        landlordId,
      });

      
      if (
        paymentRefs[index] &&
        record.amountPaid !== undefined
      ) {
        transaction.set(paymentRefs[index]!, {
          tenantId: tenantRefs[index].id,
          landlordId,
          houseNumber: record.houseNumber.trim(),
          amount: record.amountPaid,
          paymentDate: record.paymentDate,
          month: record.rentMonth,
          status: "confirmed",
          createdAt: serverTimestamp(),
        });
      }
    });
  });

  console.log(
    "Properties, tenants and payments imported successfully."
  );
}
