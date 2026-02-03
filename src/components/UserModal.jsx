import React from "react";

const UserModal = ({ user, onClose }) => {
  return (
    <div className="overlay">
      <div className="modal">
        <button className="close" onClick={onClose}>×</button>

        <h2>{user.name}</h2>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Website:</b> {user.website}</p>

        <p>
          <b>Address:</b><br />
          {user.address.street}, {user.address.city}
        </p>

        <p>
          <b>Company:</b><br />
          {user.company.name}
        </p>
      </div>
    </div>
  );
};

export default UserModal;
