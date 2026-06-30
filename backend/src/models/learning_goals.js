const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('learning_goals', {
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
    priority: {
      type: DataTypes.SMALLINT,
      allowNull: true
    },
    target_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM("active","completed","cancelled"),
      allowNull: true,
      defaultValue: "active"
    }
  }, {
    sequelize,
    tableName: 'learning_goals',
    schema: 'public',
    timestamps: true,
    underscored:true,
    indexes: [
      {
        name: "learning_goals_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
