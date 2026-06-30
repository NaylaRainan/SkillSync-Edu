const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('vector_indexes', {
    id: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.fn('gen_random_uuid'),
      primaryKey: true
    },
    name: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    bucket_id: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    data_type: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    dimension: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    distance_metric: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    metadata_configuration: {
      type: DataTypes.JSONB,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'vector_indexes',
    schema: 'storage',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "vector_indexes_name_bucket_id_idx",
        unique: true,
        fields: [
          { name: "name" },
          { name: "bucket_id" },
        ]
      },
      {
        name: "vector_indexes_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
