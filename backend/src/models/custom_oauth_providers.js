const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('custom_oauth_providers', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    provider_type: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    identifier: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    name: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    client_id: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    client_secret: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    acceptable_client_ids: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
      defaultValue: []
    },
    scopes: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: false,
      defaultValue: []
    },
    pkce_enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    attribute_mapping: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {}
    },
    authorization_params: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {}
    },
    enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    email_optional: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    issuer: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    discovery_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    skip_nonce_check: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    cached_discovery: {
      type: DataTypes.JSONB,
      allowNull: true
    },
    discovery_cached_at: {
      type: DataTypes.DATE,
      allowNull: true
    },
    authorization_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    token_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    userinfo_url: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    jwks_uri: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'custom_oauth_providers',
    schema: 'auth',
    timestamps: true,
    indexes: [
      {
        name: "custom_oauth_providers_created_at_idx",
        fields: [
          { name: "created_at" },
        ]
      },
      {
        name: "custom_oauth_providers_enabled_idx",
        fields: [
          { name: "enabled" },
        ]
      },
      {
        name: "custom_oauth_providers_identifier_idx",
        fields: [
          { name: "identifier" },
        ]
      },
      {
        name: "custom_oauth_providers_identifier_key",
        unique: true,
        fields: [
          { name: "identifier" },
        ]
      },
      {
        name: "custom_oauth_providers_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "custom_oauth_providers_provider_type_idx",
        fields: [
          { name: "provider_type" },
        ]
      },
    ]
  });
};
