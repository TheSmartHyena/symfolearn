import React from 'react';
import useTelegramAccount from './useTelegramAccount';

const UserButton: React.FC = () => {
  const user = useTelegramAccount();

  if (!user) {
    return null;
  }

  const displayName = user.username || user.first_name;

  return (
    <button className="user-button">
      {user.photo_url && (
        <img
          src={user.photo_url}
          alt={displayName}
          className="user-button__avatar"
        />
      )}
      <span className="user-button__name">{displayName}</span>
    </button>
  );
};

export default UserButton;
