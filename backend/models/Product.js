const supabase = require('../config/supabase');

class Product {
  static async getAll() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name', { ascending: true });

    if (error) console.error('Product.getAll error:', error);
    return data || [];
  }

  static async getById(id) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) console.error('Product.getById error:', error);
    return data;
  }

  static async create(data) {
    const { name, category, price, stock, min_limit } = data;
    const { data: newProduct, error } = await supabase
      .from('products')
      .insert([{ name, category, price, stock, min_limit }])
      .select()
      .single();

    if (error) throw error;
    return newProduct;
  }

  static async update(id, data) {
    const { name, category, price, stock, min_limit } = data;
    const { data: updatedProduct, error } = await supabase
      .from('products')
      .update({ name, category, price, stock, min_limit })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return updatedProduct;
  }

  static async delete(id) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }

  static async getLowStock() {
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      console.error('Product.getLowStock error:', error);
      return [];
    }

    return data.filter(p => p.stock <= p.min_limit).sort((a, b) => a.stock - b.stock);
  }
}

module.exports = Product;
