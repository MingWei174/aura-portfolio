import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getFirestore, collection, onSnapshot, doc, setDoc, deleteDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useStore } from "../store/useStore";

const firebaseConfig = {
  apiKey: "AIzaSyBYi6XO_GRY40Zpk0XjY9TvqOsODCpkFC0",
  authDomain: "portfolio-a97dc.firebaseapp.com",
  projectId: "portfolio-a97dc",
  storageBucket: "portfolio-a97dc.firebasestorage.app",
  messagingSenderId: "463196467158",
  appId: "1:463196467158:web:1a5d8b3c2c31679817fe77"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// 啟動 Firebase 監聽
export const initFirebase = async () => {
  try {
    await signInAnonymously(auth);
  } catch (error) {
    console.warn("Firebase 匿名登入失敗 (可能未開啟該功能)。這將不影響公開資料讀取，但無法進行寫入操作。", error);
    // 不 return，讓後續的資料讀取繼續執行，只要 Firestore 規則允許公開讀取就能正常顯示展櫃
  }
  
  // 監聽個人資料
  onSnapshot(doc(db, 'portfolio_profile', 'main'), (docSnap) => {
    if (docSnap.exists()) {
      useStore.getState().setProfileData(docSnap.data());
    }
  }, (error) => {
    console.error("Failed to load profile:", error);
  });

  // 監聽專案展櫃
  onSnapshot(collection(db, 'portfolio_projects'), (snapshot) => {
    const fetched = [];
    snapshot.forEach(d => fetched.push({ id: d.id, ...d.data() }));
    fetched.sort((a, b) => a.id.localeCompare(b.id));
    useStore.getState().setProjectsData(fetched);
    useStore.getState().setIsLoading(false); // 資料載入完成後隱藏 Loader
  }, (error) => {
    console.error("Failed to load projects:", error);
    useStore.getState().addToast("讀取展櫃資料失敗，將顯示展示資料", "error");
    
    // Fallback Mock Data so the user can see pedestals
    const mockData = Array.from({ length: 5 }).map((_, i) => ({
      id: `mock_${i}`,
      title: `專案展示 ${i + 1}`,
      role: 'Frontend Developer',
      date: '2024.01',
      desc: '由於後端權限未開啟，這是作為展示用的預設資料。',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80'
    }));
    useStore.getState().setProjectsData(mockData);
    useStore.getState().setIsLoading(false); // 發生錯誤時也要關閉載入
  });
};

export const uploadFileToStorage = async (file, folder) => {
  if(!file) return null;
  const fileRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
  await uploadBytes(fileRef, file);
  return await getDownloadURL(fileRef);
};

export const saveProfileToDb = async (newData) => {
  await setDoc(doc(db, 'portfolio_profile', 'main'), newData);
};

export const saveProjectToDb = async (id, newData) => {
  await setDoc(doc(db, 'portfolio_projects', id), newData);
};

export const deleteProjectFromDb = async (id) => {
  await deleteDoc(doc(db, 'portfolio_projects', id));
};