const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('webauthn_credentials', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    credential_id: {
      type: DataTypes.BLOB,
      allowNull: false
    },
    public_key: {
      type: DataTypes.BLOB,
      allowNull: false
    },
    attestation_type: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },
    aaguid: {
      type: DataTypes.UUID,
      allowNull: true
    },
    sign_count: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 0
    },
    transports: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: []
    },
    backup_eligible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    backed_up: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    friendly_name: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },
    last_used_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'webauthn_credentials',
    schema: 'auth',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "webauthn_credentials_credential_id_key",
        unique: true,
        fields: [
          { name: "credential_id" },
        ]
      },
      {
        name: "webauthn_credentials_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "webauthn_credentials_user_id_idx",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
};
