const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('user_badges', {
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
      },
      unique: "user_badges_user_id_badge_id_key"
    },
    badge_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'badges',
        key: 'id'
      },
      unique: "user_badges_user_id_badge_id_key"
    },
    earned_at: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.fn('now')
    }
  }, {
    sequelize,
    tableName: 'user_badges',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "user_badges_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "user_badges_user_id_badge_id_key",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "badge_id" },
        ]
      },
    ]
  });
};
