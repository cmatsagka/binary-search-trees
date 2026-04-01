import { tree } from './tree.js';

test('buildTree should create a balanced BST', () => {
	const myTree = tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

	expect(myTree.root).not.toBeNull();
	myTree.show();
});

test('includes: returns true if value exists in tree or false if not existing', () => {
	const myTree = tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
	expect(myTree.includes(23)).toEqual(true);
	expect(myTree.includes(51)).toEqual(false);
});

test('insert: adds a new value to the correct location', () => {
	const myTree = tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

	myTree.insert(15);
	expect(myTree.includes(15)).toBe(true);

	myTree.insert(5);
	myTree.insert(100);

	expect(myTree.includes(5)).toBe(true);
	expect(myTree.includes(100)).toBe(true);

	myTree.insert(7);
	myTree.show();
});
