const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('buckets_analytics', {
    name: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM("STANDARD","ANALYTICS","VECTOR"),
      allowNull: false,
      defaultValue: "ANALYTICS"
    },
    format: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: "ICEBERG"
    },
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    }
  }, {
    sequelize,
    tableName: 'buckets_analytics',
    schema: 'storage',
    timestamps: true,
    underscored: true,
    paranoid: true,
    indexes: [
      {
        name: "buckets_analytics_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "buckets_analytics_unique_name_idx",
        unique: true,
        fields: [
          { name: "name" },
        ]
      },
    ]
  });
};
