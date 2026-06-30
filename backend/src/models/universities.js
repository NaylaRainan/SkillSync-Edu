const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('universities', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: "universities_name_key"
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'universities',
    schema: 'public',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "universities_name_key",
        unique: true,
        fields: [
          { name: "name" },
        ]
      },
      {
        name: "universities_pkey",
        unique: true,
        fields: [
          { name: "id" },
        ]
      },
    ]
  });
};
