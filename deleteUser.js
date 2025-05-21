const { User, Ticket, sequelize } = require('./models');

async function testCascade() {
  try {
    // 1. Ensuring the database tables are synced
    await sequelize.sync();

    // 2. Creating a user with 2 tickets
    const user = await User.create(
      {
        name: 'AliaS',
        Tickets: [
          { title: 'Ticket 1' },
          { title: 'Ticket 2' }
        ]
      },
      {
        include: [Ticket] // Include association
      }
    );

    console.log('User and tickets created.');

    // 3. Deleteing the user
    await user.destroy();

    console.log('User deleted.');

    // 4. Checking if tickets are also deleted
    const remainingTickets = await Ticket.findAll();
    console.log('Remaining Tickets:', remainingTickets); // Should be empty if cascade worked
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sequelize.close(); // Closeing DB connection
  }
}

testCascade();
