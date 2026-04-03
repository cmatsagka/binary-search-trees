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
	const myTree = tree([10, 20, 30]);

	myTree.insert(15);
	expect(myTree.includes(15)).toBe(true);

	myTree.insert(5);
	myTree.insert(100);

	expect(myTree.includes(5)).toBe(true);
	expect(myTree.includes(100)).toBe(true);

	myTree.insert(10);
	myTree.show();
});

test('Comprehensive Delete Test', () => {
	const myTree = tree([1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345]);

	myTree.deleteItem(1);
	expect(myTree.includes(1)).toBe(false);

	myTree.deleteItem(324);
	expect(myTree.includes(324)).toBe(false);
	expect(myTree.includes(6345)).toBe(true);

	myTree.deleteItem(4);
	expect(myTree.includes(4)).toBe(false);

	myTree.deleteItem(8);
	expect(myTree.includes(8)).toBe(false);
	expect(myTree.root).not.toBeNull();

	myTree.show();
});

test('levelOrderForEach passes values to the callback', () => {
	const myTree = tree([1, 4, 7, 8, 9, 23, 67]);
	const result = [];

	myTree.levelOrderForEach((value) => {
		result.push(value);
	});

	const expectedOrder = [8, 4, 23, 1, 7, 9, 67];
	expect(result).toEqual(expectedOrder);
	expect(typeof result[0]).toBe('number');
});
