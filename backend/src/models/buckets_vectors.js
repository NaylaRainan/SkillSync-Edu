const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('buckets_vectors', {
    id: {
      type: DataTypes.TEXT,
      allowNull: false,
      primaryKey: true
    },
    type: {
      type: DataTypes.ENUM("STANDARD","ANALYTICS","VECTOR"),
      allowNull: false,
      defaultValue: "VECTOR"
    }
  }, {
    sequelize,
    tableName: 'buckets_vectors',
    schema: 'storage',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "buckets_vectors_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
