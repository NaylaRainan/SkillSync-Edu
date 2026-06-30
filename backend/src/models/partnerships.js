const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('partnerships', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    request_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'partner_requests',
        key: 'id'
      },
      unique: "partnerships_request_id_key"
    },
    user_one: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    user_two: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    started_at: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM("active","finished"),
      allowNull: true,
      defaultValue: "active"
    }
  }, {
    sequelize,
    tableName: 'partnerships',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "partnerships_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "partnerships_request_id_key",
        unique: true,
        fields: [
          { name: "request_id" },
        ]
      },
    ]
  });
};
