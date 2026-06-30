const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('oauth_client_states', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      primaryKey: true
    },
    provider_type: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    code_verifier: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'oauth_client_states',
    schema: 'auth',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "idx_oauth_client_states_created_at",
        fields: [
          { name: "created_at" },
        ]
      },
      {
        name: "oauth_client_states_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
