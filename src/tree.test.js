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
