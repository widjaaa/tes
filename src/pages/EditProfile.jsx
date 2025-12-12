import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Mail,
  MapPin,
  Camera,
  Save,
  Briefcase,
  Globe,
  ImageIcon,
  Phone,
  BookOpen,
  Menu,
  LayoutDashboard,
  FileText,
  Calendar,
  FolderOpen,
  Settings,
  Moon,
  Sun,
} from 'lucide-react';

import { userService } from '../services/userService';
import { useUser } from '../context/UserContext';
import { uploadToCloudinary } from '../services/cloudinaryService';
import { useTheme } from '../context/UseTheme';

export default function EditProfileContent() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { isDark, toggleTheme } = useTheme();

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);
  const originalProfile = useRef(null);

  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    namalengkap: '',
    username: '',
    email: '',
    phone: '',
    major: '',
    address: '',
    role: '',
    bio: '',
    website: '',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    cover:
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  });

  useEffect(() => {
    async function load() {
      try {
        const u = await userService.getProfile();

        const loaded = {
          namalengkap: u.fullname || '',
          username: u.username || '',
          email: u.email || '',
          phone: u.phone || '',
          major: u.major || '',
          address: u.address || '',
          role: u.role || '',
          bio: u.bio || '',
          website: u.website || '',
          avatar:
            u.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
          cover:
            u.cover ||
            'https://images.unsplash.com/photo-1579546929518-9e396f3cc809',
        };

        setProfile(loaded);
        originalProfile.current = loaded;
      } finally {
        setLoading(false);
      }
    }

    load();
    document.title = 'Edit Profile | AI Learning Insight';
  }, []);

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 font-medium transition-all duration-200 outline-none bg-white dark:bg-slate-700 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 dark:focus:ring-white placeholder:text-slate-400 dark:placeholder:text-slate-600';

  const handleChange = (e) => {
    if (!isEditing) return;
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e, type) => {
    if (!isEditing) return;

    const file = e.target.files[0];
    if (!file) return;

    const url = await uploadToCloudinary(file);

    setProfile((prev) => ({
      ...prev,
      [type]: url,
    }));
  };

  const handleSave = async () => {
    try {
      const userId = user.id;

      await userService.updateProfile(userId, {
        fullname: profile.namalengkap,
        username: profile.username,
        email: profile.email,
        phone: profile.phone,
        major: profile.major,
        role: profile.role,
        bio: profile.bio,
        address: profile.address,
        website: profile.website,
        avatar: profile.avatar,
        cover: profile.cover,
      });

      originalProfile.current = profile;
      setIsEditing(false);

      alert('Profil berhasil diperbarui!');
      navigate('/');
    } catch (err) {
      console.error('Gagal update:', err);
      alert('Gagal update profil');
    }
  };

  const handleCancel = () => {
    setProfile(originalProfile.current);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 font-sans transition-colors">
        <div className="max-w-full md:max-w-5xl lg:max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar tetap dirender agar layout tidak berubah */}
          <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

          {/* Main skeleton area (mengikuti lebar main yang asli) */}
          <main className="col-span-1 lg:col-span-9 space-y-4">
            {/* Header skeleton */}
            <div className="h-16 bg-white/60 dark:bg-slate-900/50 backdrop-blur-sm rounded-2xl mb-6 animate-pulse" />

            {/* Card wrapper (cover + avatar area) */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700 p-4">
              {/* Cover skeleton */}
              <div className="relative h-48 md:h-60 bg-slate-200 dark:bg-slate-700 rounded-lg mb-6" />

              {/* avatar skeleton + spacer */}
              <div className="flex items-start">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-slate-200 dark:bg-slate-700 -mt-20 ml-4 shadow-2xl" />
                <div className="flex-1 ml-6 space-y-4">
                  <div className="h-6 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="h-4 w-64 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
              </div>

              {/* Spacer */}
              <div className="h-6" />

              {/* Form skeleton grid */}
              <div className="px-2 md:px-4 pb-6">
                <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-8">
                  {/* Left column skeleton (inputs) */}
                  <div className="space-y-4">
                    <div className="h-5 w-40 bg-slate-200 dark:bg-slate-700 rounded" />
                    <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    </div>
                    <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                  </div>

                  {/* Right column skeleton (detail + buttons) */}
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 border border-slate-100 dark:border-slate-700">
                      <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded mb-4" />
                      <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl mb-3" />
                      <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    </div>

                    <div className="space-y-3">
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 font-sans transition-colors">
      {/* Grid Layout Utama */}
      <div className="max-w-full md:max-w-5xl lg:max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Area */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        {/* Main Content Area */}
        <main className="col-span-1 lg:col-span-9">
          <div className="flex items-center justify-between mb-6 lg:mb-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50 dark:border-slate-700 shadow-sm dark:shadow-none sticky top-4 z-20">
            <h1 className="text-xl sm:text-2xl font-bold">Profile</h1>
            <div className="flex justify-center items-center gap-4">
              <p className="text-sm text-slate-500">Your Personal Profile</p>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 
                        hover:bg-gray-200 dark:hover:bg-gray-700 
                          active:scale-95 transition-all duration-200"
                title="Toggle theme"
              >
                {isDark ? (
                  <Moon className="w-5 h-5 text-white" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-400" />
                )}
              </button>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 shadow 
                        hover:bg-gray-100 dark:hover:bg-slate-700 
                          active:scale-95 transition-all"
              >
                <Menu className="w-5 h-5 text-slate-700 dark:text-white" />
              </button>
            </div>
          </div>
          {/* --- FORM EDIT --- */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/60 dark:shadow-slate-700 overflow-hidden border border-slate-100 dark:border-slate-700">
            {/* Banner Image Section */}
            <div className="relative h-48 md:h-60 bg-slate-200 dark:bg-slate-700 group">
              <img
                src={profile.cover}
                alt="Cover"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              {/* Tombol Ganti Cover */}
              <button
                disabled={!isEditing}
                onClick={() => isEditing && coverInputRef.current.click()}
                className={`absolute top-4 right-4 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all border ${
                  isEditing
                    ? 'bg-white/20 dark:bg-slate-600 hover:bg-white/30 dark:hover:bg-slate-700 border-white dark:border-white text-white'
                    : 'bg-gray-300 dark:bg-slate-200 text-gray-500 dark:text-slate-700 border dark:border-slate-700 cursor-not-allowed'
                }`}
              >
                <ImageIcon size={16} /> Change Cover
              </button>
              <input
                type="file"
                ref={coverInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, 'cover')}
              />

              {/* Avatar Wrapper */}
              <div className="absolute -bottom-12 left-8 md:left-12">
                <div className="relative">
                  <div className="w-28 h-28 md:w-36 md:h-36 rounded-full p-1.5 bg-white dark:bg-slate-800 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-700">
                    <img
                      src={profile.avatar}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover bg-slate-100 dark:bg-slate-600"
                    />
                  </div>
                  {/* Tombol Ganti Avatar */}
                  <button
                    disabled={!isEditing}
                    onClick={() => isEditing && avatarInputRef.current.click()}
                    className={`absolute bottom-1 right-1 p-2.5 rounded-full border-4 ${
                      isEditing
                        ? 'bg-blue-600 dark:bg-slate-600 hover:bg-blue-700 dark:hover:bg-slate-700 text-white'
                        : 'bg-gray-300 dark:bg-slate-200 text-gray-500 dark:text-slate-700 border dark:border-slate-700 cursor-not-allowed'
                    }`}
                  >
                    <Camera size={18} />
                  </button>
                  <input
                    type="file"
                    ref={avatarInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'avatar')}
                  />
                </div>
              </div>
            </div>

            {/* Spacer */}
            <div className="h-16 md:h-20"></div>

            {/* Form Container */}
            <div className="px-6 pb-10 md:px-12">
              <div className="flex flex-col xl:flex-row gap-10 xl:gap-16">
                {/* Left Column: Inputs */}
                <div className="flex-1 space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 mb-1">
                      Informasi Pribadi
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      Perbarui detail informasi diri Anda di sini.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        name="namalengkap"
                        disabled={!isEditing}
                        value={profile.namalengkap}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="Nama Lengkap"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Username
                      </label>
                      <input
                        type="text"
                        name="username"
                        disabled={!isEditing}
                        value={profile.username}
                        onChange={handleChange}
                        className={inputClasses}
                        placeholder="Username"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Email
                        </label>
                        <div className="relative">
                          <Mail
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-300"
                            size={18}
                          />
                          <input
                            type="email"
                            name="email"
                            disabled={!isEditing}
                            value={profile.email}
                            onChange={handleChange}
                            className={`${inputClasses} pl-11`}
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          No. Telepon
                        </label>
                        <div className="relative">
                          <Phone
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-300"
                            size={18}
                          />
                          <input
                            type="text"
                            name="phone"
                            disabled={!isEditing}
                            value={profile.phone}
                            onChange={handleChange}
                            className={`${inputClasses} pl-11`}
                            placeholder="08..."
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Jurusan / Major
                        </label>
                        <div className="relative">
                          <BookOpen
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-300"
                            size={18}
                          />
                          <input
                            type="text"
                            name="major"
                            disabled={!isEditing}
                            value={profile.major}
                            onChange={handleChange}
                            className={`${inputClasses} pl-11`}
                            placeholder="e.g. Teknik Informatika"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          Pekerjaan / Role
                        </label>
                        <div className="relative">
                          <Briefcase
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-300"
                            size={18}
                          />
                          <input
                            type="text"
                            name="role"
                            disabled={!isEditing}
                            value={profile.role}
                            onChange={handleChange}
                            className={`${inputClasses} pl-11`}
                            placeholder="e.g. Student"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Bio Singkat
                    </label>
                    <textarea
                      rows={4}
                      name="bio"
                      disabled={!isEditing}
                      value={profile.bio}
                      onChange={handleChange}
                      className={`${inputClasses} resize-none py-3`}
                      placeholder="Ceritakan sedikit tentang diri Anda..."
                    />
                  </div>
                </div>

                {/* Right Column: Additional Details */}
                <div className="xl:w-80 space-y-6">
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-700">
                    <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-5 uppercase tracking-wider">
                      Detail Tambahan
                    </h3>
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          Alamat
                        </label>
                        <div className="flex items-center bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 transition-all shadow-sm">
                          <MapPin
                            size={18}
                            className="text-slate-400 dark:text-slate-300 mr-3"
                          />
                          <input
                            type="text"
                            name="address"
                            disabled={!isEditing}
                            value={profile.address}
                            onChange={handleChange}
                            className="w-full text-sm bg-transparent outline-none text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
                            placeholder="Alamat lengkap Anda"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Website / Portfolio
                        </label>
                        <div className="flex items-center bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:border-blue-400 transition-all shadow-sm">
                          <Globe
                            size={18}
                            className="text-slate-400 dark:text-slate-300 mr-3"
                          />
                          <input
                            type="text"
                            name="website"
                            disabled={!isEditing}
                            value={profile.website}
                            onChange={handleChange}
                            className="w-full text-sm bg-transparent outline-none text-slate-700 dark:text-slate-300  placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="pt-2 space-y-3">
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="w-full bg-blue-600 dark:bg-blue-700 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 dark:hover:bg-blue-800 transition"
                      >
                        Edit Profile
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={handleSave}
                          className="w-full bg-green-600 dark:bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-700 dark:hover:bg-green-800 transition"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={handleCancel}
                          className="w-full bg-gray-200 dark:bg-slate-600 py-3 rounded-xl font-semibold text-gray-700 dark:text-slate-300 hover:bg-gray-300 dark:hover:bg-slate-500 transition"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
