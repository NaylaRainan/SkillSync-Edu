const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('career_paths', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'career_paths',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "career_paths_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
