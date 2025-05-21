// Cascading deletion is a database feature where deleting a parent record automatically deletes all its related child records.

// Cascading deletion means when you delete a parent record (like a user), the database automatically deletes all related child records 
// (like that user’s tickets). In project, when a UserAccount is deleted, all its associated Tickets are also removed automatically.
//  This keeps the data clean and prevents orphaned tickets from staying in the database.

const { UserAccount, Ticket, sequelize } = require('./models');

async function testCascade() {
  try {
    await sequelize.sync({ force: true }); // Clean DB for test

    const user = await UserAccount.create(
      {
        name: 'AliaS',
        Tickets: [
          { title: 'Ticket 1' },
          { title: 'Ticket 2' }
        ]
      },
      {
        include: [Ticket]
      }
    );

    console.log('User and tickets created.');

    await user.destroy();
    console.log('User deleted.');

    const remainingTickets = await Ticket.findAll();
    console.log('Remaining Tickets:', remainingTickets); // Should be empty
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sequelize.close();
  }
}

testCascade();
