const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('user_skills', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      unique: "user_skills_user_id_skill_id_key"
    },
    skill_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'skills',
        key: 'id'
      },
      unique: "user_skills_user_id_skill_id_key"
    },
    level: {
      type: DataTypes.ENUM("beginner","basic","intermediate","advanced","expert"),
      allowNull: false
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    last_assessment: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'user_skills',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "user_skills_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "user_skills_user_id_skill_id_key",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "skill_id" },
        ]
      },
    ]
  });
};
