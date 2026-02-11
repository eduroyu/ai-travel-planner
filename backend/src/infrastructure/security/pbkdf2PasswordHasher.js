const crypto = require('crypto');

class Pbkdf2PasswordHasher {
  hash(password, salt = crypto.randomBytes(16).toString('hex')) {
    const hash = crypto
      .pbkdf2Sync(password, salt, 100000, 64, 'sha512')
      .toString('hex');

    return { hash, salt };
  }

  compare(password, passwordHash, salt) {
    const { hash } = this.hash(password, salt);
    return hash === passwordHash;
  }
}

module.exports = { Pbkdf2PasswordHasher };
