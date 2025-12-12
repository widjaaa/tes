import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileCard = ({ name = 'Learner', level = 'Basic', avatar = 'U' }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/edit-profile');
  };

  const isImage = typeof avatar === 'string' && avatar.startsWith('http');

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-3 bg-slate-100 dark:bg-slate-900 rounded-full pl-4 pr-2 py-1.5 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
    >
      <div className="text-right hidden md:block">
        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Level {level}</div>
        <div className="text-sm font-bold text-slate-800 dark:text-slate-100 leading-none">
          {name}
        </div>
      </div>
      {/* Avatar */}
      {isImage ? (
        <img
          src={avatar}
          alt={name}
          className="w-9 h-9 rounded-full object-cover shadow-md"
        />
      ) : (
        <div className="w-9 h-9 bg-blue-600 dark:bg-blue-700 rounded-full flex items-center justify-center text-white dark:text-black font-bold shadow-md">
          {avatar}
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
