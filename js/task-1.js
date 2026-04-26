const categories = document.querySelectorAll('#categories .js-item');

console.log('Number of categories:', categories.length);

categories.forEach(category => {
  const title = category.querySelector('h2').textContent;
  const itemsCount = category.querySelectorAll('ul li').length;

  console.log('Category:', title);
  console.log('Elements:', itemsCount);
});
