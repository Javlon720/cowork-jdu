const supabase = require('../config/supabase');

class StockEntry {
  static async create(data) {
    const { product_id, quantity, type, comment } = data;

    const { data: entry, error: insertError } = await supabase
      .from('stock_entries')
      .insert([{
        product_id,
        quantity,
        type,
        comment,
        date: new Date().toISOString()
      }])
      .select()
      .single();

    if (insertError) throw insertError;

    const { data: product, error: fetchError } = await supabase
      .from('products')
      .select('stock')
      .eq('id', product_id)
      .single();

    if (fetchError) {
      console.error('StockEntry: Failed to fetch product for update');
      throw fetchError;
    }

    let newStock = product.stock;
    if (type === 'in') {
      newStock += parseInt(quantity);
    } else {
      newStock -= parseInt(quantity);
    }

    const { error: updateError } = await supabase
      .from('products')
      .update({ stock: newStock })
      .eq('id', product_id);

    if (updateError) {
      console.error('StockEntry: Failed to update product stock');
      throw updateError;
    }

    return entry;
  }

  static async getAll() {
    const { data, error } = await supabase
      .from('stock_entries')
      .select(`
        *,
        products (
          name,
          category
        )
      `)
      .order('date', { ascending: false });

    if (error) {
      console.error('StockEntry.getAll error:', error);
      return [];
    }

    return data.map(entry => ({
      ...entry,
      product_name: entry.products ? entry.products.name : 'Unknown',
      category: entry.products ? entry.products.category : 'Unknown'
    }));
  }

  static async getByProduct(productId) {
    const { data, error } = await supabase
      .from('stock_entries')
      .select('*')
      .eq('product_id', productId)
      .order('date', { ascending: false });

    if (error) {
      console.error('StockEntry.getByProduct error:', error);
      return [];
    }
    return data;
  }
}

module.exports = StockEntry;
