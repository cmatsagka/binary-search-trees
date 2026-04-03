# Custom Binary Search Tree (JavaScript)

A from-scratch implementation of a **Balanced Binary Search Tree (BST)** data structure, built as part of [The Odin Project](https://www.theodinproject.com/lessons/javascript-binary-search-trees) curriculum. This project focuses on recursive algorithms, tree balancing, and various traversal strategies using JavaScript **Factory Functions**.

## 🚀 Features

This implementation includes a variety of methods to build, manipulate, and analyze the tree:

- **`insert(value)`**: Adds a new node containing the value to the tree while maintaining BST properties.
- **`deleteItem(value)`**: Removes the node with the given value, handling cases for leaf nodes, nodes with one child, and nodes with two children.
- **`find(value)`**: Returns the node with the given value.
- **`levelOrderForEach(callback)`**: Traverses the tree in breadth-first order and applies a callback to each node.
- **`inOrderForEach(callback)`**: Traverses the tree in "Left-Root-Right" order (returns sorted data).
- **`preOrderForEach(callback)`**: Traverses the tree in "Root-Left-Right" order.
- **`postOrderForEach(callback)`**: Traverses the tree in "Left-Right-Root" order.
- **`height(value)`**: Returns the number of edges in the longest path from a given node to a leaf node.
- **`depth(value)`**: Returns the number of edges from the root to a given node.
- **`isBalanced()`**: Checks if the tree is balanced (height difference between subtrees is ≤ 1).
- **`rebalance()`**: Rebalances an unbalanced tree by rebuilding it from a sorted array.

### 🌟 Visualization

- **`prettyPrint()`**: A console utility that visualizes the tree structure in a structured, "sideways" format.

---

## 🛠️ Installation & Testing

This project uses **Babel** to support modern ES6 modules and **Jest** for comprehensive unit testing of tree rotations and traversals.

### 1. Clone the repo

```bash
git clone git@github.com:cmatsagka/binary-search-trees.git

cd binary-search-trees
```

### 2. Install dependencies:

```bash
npm install
```

### 2. Run tests:

```bash
npm test
```
