const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('users', {
    id: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "users_email_key"
    },
    password: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    photo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    university_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'universities',
        key: 'id'
      }
    },
    major_id: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'majors',
        key: 'id'
      }
    },
    entry_year: {
      type: DataTypes.SMALLINT,
      allowNull: false
    },
    current_semester: {
      type: DataTypes.SMALLINT,
      allowNull: false
    },
    partner_mode: {
      type: DataTypes.ENUM("mentor", "learner", "study_buddy", "flexible"),
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM("admin", "student"),
      allowNull: false,
      defaultValue: "student"
    },
    status: {
      type: DataTypes.ENUM("active", "inactive", "suspended"),
      allowNull: false,
      defaultValue: "active"
    }
  }, {
    sequelize,
    tableName: 'users',
    schema: 'public',
    timestamps: true,
    underscored: true, 
    indexes: [
      {
        name: "users_email_key",
        unique: true,
        fields: ["email"]
      },
      {
        name: "users_pkey",
        unique: true,
        fields: ["id"]
      },
    ]
  });
};
