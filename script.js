function orderNow(product) {
  let number = "919682963230";
  let message = `Hello, I want to order ${product}`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`);
}
