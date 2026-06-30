const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('skills', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    category_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "skills_name_key"
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    difficulty: {
      type: DataTypes.ENUM("beginner","intermediate","advanced"),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'skills',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "skills_name_key",
        unique: true,
        fields: [
          { name: "name" },
        ]
      },
      {
        name: "skills_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
