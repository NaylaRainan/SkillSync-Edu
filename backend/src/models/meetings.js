const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('meetings', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    partnership_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'partnerships',
        key: 'id'
      }
    },
    meeting_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    meeting_time: {
      type: DataTypes.TIME,
      allowNull: true
    },
    meeting_link: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM("planned","completed","cancelled"),
      allowNull: true,
      defaultValue: "planned"
    }
  }, {
    sequelize,
    tableName: 'meetings',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "meetings_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
