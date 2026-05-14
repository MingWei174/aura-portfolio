import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';
import { uploadFileToStorage, saveProfileToDb, saveProjectToDb, deleteProjectFromDb } from '../../service/firebase';

export default function AdminModal() {
  const { 
    isAdminModalOpen, setAdminModalOpen, 
    adminActiveTab, setAdminActiveTab, 
    profileData, projectsData, 
    addToast, setIsLoading 
  } = useStore();

  const [editId, setEditId] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editRole, setEditRole] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editImageFile, setEditImageFile] = useState(null);
  const [editVideoUrl, setEditVideoUrl] = useState('');
  const [editVideoFile, setEditVideoFile] = useState(null);
  const [editGalleryUrl, setEditGalleryUrl] = useState('');
  const [editGalleryFiles, setEditGalleryFiles] = useState([]);
  const [editDesc, setEditDesc] = useState('');

  const [profileAvatarUrl, setProfileAvatarUrl] = useState('');
  const [profileAvatarFile, setProfileAvatarFile] = useState(null);
  const [profileName, setProfileName] = useState('');
  const [profileTitle, setProfileTitle] = useState('');
  const [profileDetails, setProfileDetails] = useState('');

  useEffect(() => {
    if (isAdminModalOpen) {
      loadProfileToForm();
      prepareNewProject();
    }
  }, [isAdminModalOpen, profileData]);

  const loadProfileToForm = () => {
    setProfileAvatarUrl(profileData.avatar || '');
    setProfileName(profileData.name || '');
    setProfileTitle(profileData.title || '');
    setProfileDetails((profileData.details || []).join('\n'));
    setProfileAvatarFile(null);
  };

  const prepareNewProject = () => {
    if (projectsData.length >= 10) {
      addToast('已達展櫃數量上限 (10個)', 'error');
      return;
    }
    setEditId('proj_' + Date.now());
    setEditTitle(''); setEditRole(''); setEditDate(''); setEditDesc('');
    setEditImageUrl(''); setEditImageFile(null);
    setEditVideoUrl(''); setEditVideoFile(null);
    setEditGalleryUrl(''); setEditGalleryFiles([]);
  };

  const loadProjectToForm = (p) => {
    setEditId(p.id);
    setEditTitle(p.title || '');
    setEditRole(p.role || '');
    setEditDate(p.date || '');
    setEditImageUrl(p.image || '');
    setEditImageFile(null);
    setEditVideoUrl(p.videoUrl || '');
    setEditVideoFile(null);
    setEditGalleryUrl((p.gallery || []).join(',\n'));
    setEditGalleryFiles([]);
    setEditDesc(p.desc || '');
  };

  const handleSaveProfile = async () => {
    setIsLoading(true, "更新個人資料中...");
    try {
      let avatarUrl = profileAvatarUrl.trim();
      if (profileAvatarFile) {
        const url = await uploadFileToStorage(profileAvatarFile, 'avatars');
        if (url) avatarUrl = url;
      }
      const newData = {
        avatar: avatarUrl,
        name: profileName.trim(),
        title: profileTitle.trim(),
        details: profileDetails.split('\n').map(s => s.trim()).filter(s => s)
      };
      await saveProfileToDb(newData);
      addToast('個人資料更新成功！', 'success');
      setAdminModalOpen(false);
    } catch (e) {
      addToast("更新失敗：" + e.message, 'error');
    }
    setIsLoading(false);
  };

  const handleSaveProject = async () => {
    const title = editTitle.trim();
    if (!title) return addToast("請輸入專案標題！", 'error');
    setIsLoading(true, "處理檔案上傳與資料儲存中...");
    try {
      let imageUrl = editImageUrl.trim();
      if (editImageFile) {
        const u = await uploadFileToStorage(editImageFile, 'images');
        if (u) imageUrl = u;
      }
      
      let videoUrl = editVideoUrl.trim();
      if (editVideoFile) {
        const u = await uploadFileToStorage(editVideoFile, 'videos');
        if (u) videoUrl = u;
      }

      let galleryUrls = editGalleryUrl.split(',').map(s => s.trim()).filter(s => s);
      if (editGalleryFiles.length > 0) {
        for (let i = 0; i < editGalleryFiles.length; i++) {
          const u = await uploadFileToStorage(editGalleryFiles[i], 'gallery');
          if (u) galleryUrls.push(u);
        }
      }

      const newData = {
        id: editId, title, role: editRole, date: editDate,
        image: imageUrl, videoUrl, gallery: galleryUrls, desc: editDesc
      };
      await saveProjectToDb(editId, newData);
      addToast('資料庫更新成功！', 'success');
      setAdminModalOpen(false);
    } catch (e) {
      addToast("儲存失敗: " + e.message, 'error');
    }
    setIsLoading(false);
  };

  const handleDeleteProject = async () => {
    if (!window.confirm("確定要刪除這個專案展櫃嗎？這項操作無法復原。")) return;
    setIsLoading(true, "刪除中...");
    try {
      await deleteProjectFromDb(editId);
      addToast('展櫃已刪除！', 'success');
      setAdminModalOpen(false);
    } catch (e) {
      addToast("刪除失敗", 'error');
    }
    setIsLoading(false);
  };

  return (
    <AnimatePresence>
      {isAdminModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-[10px] z-[300] flex justify-center items-center p-4 pointer-events-auto"
        >
          <div className="w-full max-w-5xl bg-[#111111] rounded-xl shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col max-h-[90vh] overflow-hidden border border-[#e5a93c]">
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black">
              <div className="font-bold text-[#e5a93c] tracking-widest text-sm flex items-center gap-3 uppercase">
                <span className="w-2 h-2 rounded-full bg-[#e63946] animate-pulse"></span>
                資料庫系統覆寫 (Database Override)
              </div>
              <button onClick={() => setAdminModalOpen(false)} className="text-neutral-500 hover:text-white text-xl leading-none font-bold">✕</button>
            </div>

            {/* Tabs */}
            <div className="px-8 pt-5 flex gap-8 border-b border-white/10 bg-[#111]">
              <button 
                onClick={() => setAdminActiveTab('projects')} 
                className={`font-bold tracking-widest pb-3 text-xs uppercase transition-colors ${adminActiveTab === 'projects' ? 'text-[#e5a93c] border-b-2 border-[#e5a93c]' : 'text-neutral-500 hover:text-white'}`}
              >
                展櫃管理
              </button>
              <button 
                onClick={() => setAdminActiveTab('profile')} 
                className={`font-bold tracking-widest pb-3 text-xs uppercase transition-colors ${adminActiveTab === 'profile' ? 'text-[#e5a93c] border-b-2 border-[#e5a93c]' : 'text-neutral-500 hover:text-white'}`}
              >
                個人資料
              </button>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto flex-1 bg-[#151515]">
              {adminActiveTab === 'projects' ? (
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="w-full lg:w-1/3 border-r border-white/5 pr-6">
                    <div className="flex justify-between items-center mb-6">
                      <div className="text-xs text-neutral-400 tracking-wider font-bold">現有展櫃 ({projectsData.length}/10)</div>
                      <button onClick={prepareNewProject} className="text-xs bg-[#e5a93c] text-black px-3 py-1 font-bold rounded transition-colors uppercase hover:bg-white">+ 新增</button>
                    </div>
                    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                      {projectsData.map(p => (
                        <div key={p.id} onClick={() => loadProjectToForm(p)} className="flex items-center gap-4 p-3 bg-black/40 border border-white/5 hover:border-[#e5a93c] cursor-pointer transition-colors rounded">
                          <img src={p.image || 'https://placehold.co/100x100'} alt="thumb" className="w-12 h-12 object-cover rounded bg-black" />
                          <div className="flex-1 overflow-hidden">
                            <div className="text-xs font-bold text-white truncate mb-1">{p.title}</div>
                            <div className="text-[9px] text-[#e5a93c] uppercase tracking-widest">{p.date}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-2/3">
                    <div className="text-sm text-white mb-6 tracking-widest font-bold border-l-4 border-[#e5a93c] pl-2">
                      {editTitle ? `編輯: ${editTitle}` : '新增展櫃資料 (NEW)'}
                    </div>
                    <div className="grid grid-cols-2 gap-5 mb-4">
                      <div>
                        <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">標題 (Title)</label>
                        <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="專案名稱" />
                      </div>
                      <div>
                        <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">角色 (Role)</label>
                        <input type="text" value={editRole} onChange={(e) => setEditRole(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="擔任職位" />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">日期 (Date)</label>
                      <input type="text" value={editDate} onChange={(e) => setEditDate(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="例如：2024.07" />
                    </div>
                    <div className="mb-4 bg-black/40 p-4 rounded border border-white/5">
                      <label className="text-[10px] text-[#e5a93c] tracking-wider mb-2 block font-bold uppercase">展櫃縮圖 (Thumbnail) - 必填</label>
                      <div className="flex gap-2 items-center">
                        <input type="file" onChange={(e) => setEditImageFile(e.target.files[0])} accept="image/*" className="text-xs text-neutral-400 w-1/2" />
                        <span className="text-xs text-neutral-600">或</span>
                        <input type="text" value={editImageUrl} onChange={(e) => setEditImageUrl(e.target.value)} className="w-full flex-1 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="圖片網址" />
                      </div>
                    </div>
                    <div className="mb-4 bg-black/40 p-4 rounded border border-white/5">
                      <label className="text-[10px] text-neutral-300 tracking-wider mb-2 block font-bold uppercase">專案影片 (Video MP4) - 選填</label>
                      <div className="flex gap-2 items-center">
                        <input type="file" onChange={(e) => setEditVideoFile(e.target.files[0])} accept="video/mp4,video/webm" className="text-xs text-neutral-400 w-1/2" />
                        <span className="text-xs text-neutral-600">或</span>
                        <input type="text" value={editVideoUrl} onChange={(e) => setEditVideoUrl(e.target.value)} className="w-full flex-1 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="影片網址" />
                      </div>
                    </div>
                    <div className="mb-4 bg-black/40 p-4 rounded border border-white/5">
                      <label className="text-[10px] text-neutral-300 tracking-wider mb-2 block font-bold uppercase">活動照片 (Gallery) - 可選多張</label>
                      <input type="file" multiple onChange={(e) => setEditGalleryFiles(e.target.files)} accept="image/*" className="text-xs text-neutral-400 mb-2 w-full" />
                      <textarea value={editGalleryUrl} onChange={(e) => setEditGalleryUrl(e.target.value)} className="w-full h-16 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="或貼上圖片網址 (用逗號分隔)"></textarea>
                    </div>
                    <div className="mb-6">
                      <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">詳細描述 (Description)</label>
                      <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="w-full h-32 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="經歷說明..."></textarea>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={handleSaveProject} className="flex-1 bg-[#e5a93c] text-black border-none text-xs py-3 uppercase tracking-widest font-bold rounded">儲存資料 (Save)</button>
                      {projectsData.some(p => p.id === editId) && (
                        <button onClick={handleDeleteProject} className="bg-transparent border border-[#e63946] text-[#e63946] px-6 hover:bg-[#e63946] hover:text-white text-xs font-bold tracking-widest rounded transition-colors uppercase">刪除 (Del)</button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-2xl mx-auto">
                  <div className="text-sm text-white mb-6 tracking-widest font-bold border-l-4 border-[#e5a93c] pl-2 uppercase">修改個人資料</div>
                  <div className="mb-4 bg-black/40 p-4 rounded border border-white/5">
                    <label className="text-[10px] text-[#e5a93c] tracking-wider mb-2 block font-bold uppercase">大頭照 (Avatar)</label>
                    <div className="flex gap-2 items-center">
                      <input type="file" onChange={(e) => setProfileAvatarFile(e.target.files[0])} accept="image/*" className="text-xs text-neutral-400 w-1/2" />
                      <span className="text-xs text-neutral-600">或</span>
                      <input type="text" value={profileAvatarUrl} onChange={(e) => setProfileAvatarUrl(e.target.value)} className="w-full flex-1 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder="圖片網址" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5 mb-4">
                    <div>
                      <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">姓名 (Name)</label>
                      <input type="text" value={profileName} onChange={(e) => setProfileName(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" />
                    </div>
                    <div>
                      <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">頭銜/科系 (Title)</label>
                      <input type="text" value={profileTitle} onChange={(e) => setProfileTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="text-[10px] text-neutral-400 tracking-wider mb-1 block uppercase">基本資料清單 (每行一筆)</label>
                    <textarea value={profileDetails} onChange={(e) => setProfileDetails(e.target.value)} className="w-full h-32 bg-white/5 border border-white/10 text-white p-2.5 rounded text-xs outline-none focus:border-[#e5a93c]" placeholder=" 居住地：台灣..."></textarea>
                  </div>
                  <button onClick={handleSaveProfile} className="w-full bg-[#e5a93c] text-black border-none text-xs py-3 tracking-widest font-bold uppercase rounded">更新資料 (Update)</button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
