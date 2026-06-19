const bcrypt = require('bcryptjs');
bcrypt.hash('lmsadmin', 10).then(console.log);
