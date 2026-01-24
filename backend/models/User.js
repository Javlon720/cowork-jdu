const supabase = require('../config/supabase');
const bcrypt = require('bcryptjs');

class User {
  static async findByUsername(username) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is "Row not found"
      console.error('User.findByUsername error:', error);
    }
    return data;
  }

  static async create(data) {
    const { username, password, role } = data;
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data: newUser, error } = await supabase
      .from('users')
      .insert([{ username, password: hashedPassword, role: role || 'user' }])
      .select()
      .single();

    if (error) {
      throw error;
    }
    return newUser;
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;
