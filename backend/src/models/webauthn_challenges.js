const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('webauthn_challenges', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: true
    },
    challenge_type: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    session_data: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    expires_at: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'webauthn_challenges',
    schema: 'auth',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "webauthn_challenges_expires_at_idx",
        fields: [
          { name: "expires_at" },
        ]
      },
      {
        name: "webauthn_challenges_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "webauthn_challenges_user_id_idx",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
};
