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
    // Note: Simple filter. Supabase JS doesn't support "stock <= min_limit" column comparison directly 
    // in basic filter syntax without custom filter logic or RPC if comparisons are complex.
    // But 'lte' takes a specific value, not a column name.
    // Workaround: Get all products and filter in JS, OR use a raw query if absolutely needed.
    // However, Supabase JS mostly supports column filtering if enabled? No, .lte('stock', 'min_limit') compares to string "min_limit".
    // Better strategy for standard client: Fetch where stock <= constant? No, both columns vary.
    // Solution 1: Fetch all and filter (easiest for small inventories).
    // Solution 2: Create a View in DB `low_stock_products` and select from it.
    // Given user only has Anon Key (no CREATE VIEW), I'll use JS filtering for now.

    // Check if we can use .lte. Wait, we can't compare two columns easily in client.
    // I will fetch all and filter in JS.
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
