function filtrerTableau(tab, condition) {
  return tab.filter(condition);
}

// Exemple :
filtrerTableau([1, 2, 3, 4], (x) => x > 2); // [3, 4]
