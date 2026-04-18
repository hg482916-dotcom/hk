import React, { useState, useEffect } from 'react';
import { 
  Upload, 
  File, 
  Trash2, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Video,
  Presentation,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, storage } from '../../lib/firebase';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { 
  ref, 
  uploadBytesResumable, 
  getDownloadURL, 
  deleteObject 
} from 'firebase/storage';
import { useAuth } from '../../context/AuthContext';

interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'ppt' | 'video';
  courseId: string;
  chapter: string;
  topic: string;
  fileUrl: string;
  storagePath: string;
  createdAt: any;
}

const StudyMaterialManager = () => {
  const { user } = useAuth();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    courseId: 'Class 12 - Physics',
    chapter: '',
    topic: '',
    type: 'pdf' as 'pdf' | 'ppt' | 'video'
  });
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const q = query(collection(db, 'studyMaterials'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Material[];
      setMaterials(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !user) return;

    setUploading(true);
    setProgress(0);
    setError('');

    const storagePath = `materials/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(p);
      },
      (err) => {
        setError(err.message);
        setUploading(false);
      },
      async () => {
        const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
        
        await addDoc(collection(db, 'studyMaterials'), {
          ...formData,
          fileUrl: downloadUrl,
          storagePath: storagePath,
          teacherId: user.uid,
          createdAt: serverTimestamp()
        });

        setUploading(false);
        setFormData({ title: '', courseId: 'Class 12 - Physics', chapter: '', topic: '', type: 'pdf' });
        setFile(null);
        fetchMaterials();
      }
    );
  };

  const handleDelete = async (material: Material) => {
    if (!window.confirm('Are you sure you want to delete this material?')) return;
    
    try {
      // Delete from Storage
      const storageRef = ref(storage, material.storagePath);
      await deleteObject(storageRef);
      
      // Delete from Firestore
      await deleteDoc(doc(db, 'studyMaterials', material.id));
      
      setMaterials(prev => prev.filter(m => m.id !== material.id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif font-bold gold-text">Study Material</h2>
          <p className="text-[#94a3b8] tracking-widest uppercase text-[10px] font-bold mt-1">Manage Course Content & Resources</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Form */}
        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-24">
            <h3 className="text-lg font-bold mb-6 flex items-center">
              <Plus className="w-5 h-5 text-[#22d3ee] mr-2" />
              Upload New
            </h3>
            
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Title</label>
                <input 
                  required
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Chapter 1 Notes"
                  className="w-full px-4 py-3 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[#f59e0b] transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Type</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value as any})}
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[#f59e0b] transition-all text-white"
                  >
                    <option value="pdf">PDF</option>
                    <option value="ppt">PPT</option>
                    <option value="video">Video</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Chapter</label>
                  <input 
                    required
                    type="text" 
                    value={formData.chapter}
                    onChange={e => setFormData({...formData, chapter: e.target.value})}
                    placeholder="CH 01"
                    className="w-full px-4 py-3 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[#f59e0b] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Topic</label>
                <input 
                  required
                  type="text" 
                  value={formData.topic}
                  onChange={e => setFormData({...formData, topic: e.target.value})}
                  placeholder="e.g. Quantum Mechanics"
                  className="w-full px-4 py-3 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[#f59e0b] transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Course</label>
                <select 
                   value={formData.courseId}
                   onChange={e => setFormData({...formData, courseId: e.target.value})}
                   className="w-full px-4 py-3 bg-white/5 border border-[var(--color-glass-border)] rounded-xl focus:outline-none focus:border-[#f59e0b] transition-all text-white"
                >
                   <option value="Class 12 - Physics">Class 12 - Physics</option>
                   <option value="Class 11 - Physics">Class 11 - Physics</option>
                   <option value="JEE-Advanced Special">JEE-Advanced Special</option>
                   <option value="Foundation Math">Foundation Math</option>
                </select>
              </div>

              <div className="pt-2">
                <input 
                  type="file" 
                  id="file-upload" 
                  className="hidden" 
                  onChange={e => setFile(e.target.files?.[0] || null)}
                  accept={formData.type === 'video' ? 'video/*' : formData.type === 'pdf' ? '.pdf' : '.ppt,.pptx'}
                />
                <label 
                  htmlFor="file-upload"
                  className="w-full flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-[#22d3ee]/40 hover:bg-[#22d3ee]/5 transition-all group"
                >
                  <Upload className="w-8 h-8 text-[#94a3b8] group-hover:text-[#22d3ee] mb-2" />
                  <span className="text-xs font-bold text-[#94a3b8] group-hover:text-white truncate max-w-full px-4">
                    {file ? file.name : 'Click to select file'}
                  </span>
                </label>
              </div>

              {uploading && (
                <div className="space-y-2 animate-in fade-in">
                  <div className="flex justify-between text-[10px] font-bold uppercase">
                    <span>Uploading...</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#f59e0b] transition-all duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-400/10 border border-red-400/20 rounded-xl flex items-start space-x-2 text-red-400 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit"
                disabled={!file || uploading}
                className="w-full btn-primary-gold flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                <span>{uploading ? 'Processing...' : 'Complete Upload'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* List of Materials */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white px-2">Published Resources</h3>
            <div className="flex gap-2">
               <button className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold hover:bg-white/10">Filter</button>
               <button className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold hover:bg-white/10">Sort</button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 relative">
            <AnimatePresence mode="popLayout">
              {materials.map((m) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={m.id} 
                  className="glass-card p-5 group flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border border-white/5
                      ${m.type === 'pdf' ? 'bg-red-500/10 text-red-500' : m.type === 'video' ? 'bg-[#22d3ee]/10 text-[#22d3ee]' : 'bg-orange-500/10 text-orange-500'}
                    `}>
                      {m.type === 'pdf' ? <FileText /> : m.type === 'video' ? <Video /> : <Presentation />}
                    </div>
                    <button 
                      onClick={() => handleDelete(m)}
                      className="p-1 px-2 text-red-400/40 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded hover:bg-red-400/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm mb-1 truncate">{m.title}</h4>
                    <div className="flex items-center space-x-2 text-[10px] text-[#94a3b8] font-bold uppercase tracking-wider mb-4">
                      <span>{m.courseId}</span>
                      <span className="w-1 h-1 bg-slate-700 rounded-full" />
                      <span>{m.chapter}</span>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-[10px] text-slate-500">{m.topic}</p>
                      <a 
                        href={m.fileUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-[10px] font-bold text-[#22d3ee] underline underline-offset-4 hover:text-[#f59e0b] transition-colors"
                      >
                        VIEW RESOURCE
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {materials.length === 0 && !loading && (
              <div className="col-span-2 py-20 text-center glass-card border-dashed">
                <Presentation className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No materials uploaded yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyMaterialManager;
