'use strict';

const { Model } = require('sequelize');
const { sequelize } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.createTable('channel', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references : {
          model : 'user',
          key: 'id'
        } 
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.createTable('video', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false
      },
      channel_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references : {
          model : 'user',
          key: 'id'
        } 
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropAllTables();
  }
};

/*
**npm run migrate

if success - 
> migration_seed@1.0.0 migrate
> npx sequelize-cli db:migrate


Sequelize CLI [Node: 18.20.8, CLI: 6.6.3, ORM: 6.37.7]

Loaded configuration file "config/config.json".
Using environment "development".
== 20250512060641-create-user: migrating =======
== 20250512060641-create-user: migrated (0.017s)

**npm run down

if success -

> migration_seed@1.0.0 down
> npx sequelize-cli db:migrate:undo

Sequelize CLI [Node: 18.20.8, CLI: 6.6.3, ORM: 6.37.7]

Loaded configuration file "config/config.json".
Using environment "development".
== 20250512060641-create-user: reverting =======
== 20250512060641-create-user: reverted (0.030s)
*/