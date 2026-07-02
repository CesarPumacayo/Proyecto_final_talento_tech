import {db} from '../data/firebase.data.js';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc
} from 'firebase/firestore';

const productsCollection = collection(db, 'products');

// Obtener todos los productos
export const findAll = async () => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// Obtener un producto por ID
export const findById = async (id) => {
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data()
  };
};

// Crear un nuevo producto
export const create = async (productData) => {
  const docRef = await addDoc(productsCollection, productData);
  return {
    id: docRef.id,
    ...productData
  };
};

// Eliminar un producto
export const remove = async (id) => {
  const docRef = doc(db, 'products', id);
  await deleteDoc(docRef);
  return true;
};