const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('availability', {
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
    day: {
      type: DataTypes.ENUM("mon","tue","wed","thu","fri","sat","sun"),
      allowNull: false
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: false
    },
    end_time: {
      type: DataTypes.TIME,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'availability',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "availability_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
