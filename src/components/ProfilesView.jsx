import { useState } from 'react';
import { GrillProfile } from '../lib/models.js';

const ProfilesView = ({ profiles, onAddProfile, onUpdateProfile, onDeleteProfile }) => {
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddProfile = () => {
    setShowAddForm(true);
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold mb-8">Grillprofile verwalten</h2>
      
      <div className="space-y-4 mb-8">
        {profiles.map(profile => (
          <div key={profile.id} className="profile-card">
            <div className="profile-info">
              <div className="profile-name">{profile.name}</div>
              <div className="profile-details">
                {profile.model && `${profile.model} • `}
                {profile.totalBurners} Brenner • {profile.powerPerBurner} kW pro Brenner
              </div>
            </div>
          </div>
        ))}
      </div>

      {!showAddForm && (
        <div className="add-profile">
          <button onClick={handleAddProfile}>
            + Neues Profil hinzufügen
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilesView;
