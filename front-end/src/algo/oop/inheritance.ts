type CartItem = { id: string; price: number; qty: number };

class Cart {
  private arrayCart: CartItem[] = [];

  addItem(item: CartItem) {
    if (item.qty <= 0) {
      throw new Error(`qty can't be less 0`);
    }

    if (item.price < 0) {
      throw new Error(`'price can't be less 0`);
    }

    for (let i = 0; i < this.arrayCart.length; i++) {
      if (
        item.id.trim().toLowerCase() ===
        this.arrayCart[i].id.trim().toLowerCase()
      ) {
        this.arrayCart[i].qty = item.qty + this.arrayCart[i].qty;
        return;
      }
    }
    this.arrayCart.push({ ...item });
  }
  get items(): CartItem[] {
    const cartItems = this.arrayCart.map((item) => {
      return { ...item };
    });
    return cartItems;
  }

  get total(): number {
    let totalSum = 0;
    for (let i = 0; i < this.arrayCart.length; i++) {
      totalSum = totalSum + this.arrayCart[i].price * this.arrayCart[i].qty;
    }

    return totalSum;
  }
}

const cart = new Cart();
cart.addItem({ id: 'Штука', price: 10, qty: 1 });
cart.addItem({ id: 'Хлеб', price: 20, qty: 2 });

console.log(cart.items, cart.total);

const list = cart.items;
list.push({ id: 'Взлом', price: -500, qty: -10 });
list[0].qty = -999;
list[0].id = 'кек';
console.log(list, cart.total);
console.log(cart.items);
