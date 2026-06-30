const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('assessment_results', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    skill_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'skills',
        key: 'id'
      }
    },
    total_question: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    correct_answer: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    level: {
      type: DataTypes.ENUM("beginner","basic","intermediate","advanced","expert"),
      allowNull: true
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'assessment_results',
    schema: 'public',
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,
    indexes: [
      {
        name: "assessment_results_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
