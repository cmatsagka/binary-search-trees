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

test('inOrderForEach visits nodes in sorted numerical order', () => {
	const myTree = tree([23, 8, 4, 1, 67, 9, 7]);

	const result = [];

	myTree.inOrderForEach((value) => {
		result.push(value);
	});

	const expectedOrder = [1, 4, 7, 8, 9, 23, 67];
	expect(result).toEqual(expectedOrder);
});

test('preOrderForEach visits nodes in Data-Left-Right order', () => {
	const myTree = tree([1, 4, 7, 8, 9, 23, 67]);

	const result = [];

	myTree.preOrderForEach((value) => {
		result.push(value);
	});

	const expectedOrder = [8, 4, 1, 7, 23, 9, 67];
	expect(result).toEqual(expectedOrder);
});

test('postOrderForEach visits nodes in Left-Right-Data order', () => {
	const myTree = tree([1, 4, 7, 8, 9, 23, 67]);

	const result = [];

	myTree.postOrderForEach((value) => {
		result.push(value);
	});

	const expectedOrder = [1, 7, 4, 9, 67, 23, 8];
	expect(result).toEqual(expectedOrder);
});

test('height returns the correct number of edges to the furthest leaf', () => {
	const myTree = tree([1, 4, 7, 8, 9, 23, 67]);

	expect(myTree.height(8)).toBe(2);
	expect(myTree.height(4)).toBe(1);
	expect(myTree.height(1)).toBe(0);
	expect(myTree.height(100)).toBeUndefined();
});

test('depth returns the correct number of edges from the root to the node', () => {
	const myTree = tree([1, 4, 7, 8, 9, 23, 67]);

	expect(myTree.depth(8)).toBe(0);
	expect(myTree.depth(4)).toBe(1);
	expect(myTree.depth(23)).toBe(1);
	expect(myTree.depth(1)).toBe(2);
	expect(myTree.depth(67)).toBe(2);
	expect(myTree.depth(999)).toBeUndefined();
});

test('isBalanced identifies balanced and unbalanced trees', () => {
	const balancedTree = tree([1, 4, 7, 8, 9, 23, 67]);
	expect(balancedTree.isBalanced()).toBe(true);

	balancedTree.insert(100);
	balancedTree.insert(101);
	balancedTree.insert(102);

	expect(balancedTree.isBalanced()).toBe(false);
});

test('isBalanced works on an empty tree and single node', () => {
	const emptyTree = tree([]);
	expect(emptyTree.isBalanced()).toBe(true);

	const singleNodeTree = tree([10]);
	expect(singleNodeTree.isBalanced()).toBe(true);
});

test('rebalance transforms an unbalanced tree into a balanced one', () => {
	const myTree = tree([10, 20, 30]);
	expect(myTree.isBalanced()).toBe(true);

	myTree.insert(40);
	myTree.insert(50);
	myTree.insert(60);
	myTree.insert(70);

	expect(myTree.isBalanced()).toBe(false);

	myTree.rebalance();

	expect(myTree.isBalanced()).toBe(true);

	const result = [];
	myTree.inOrderForEach((val) => result.push(val));
	expect(result).toEqual([10, 20, 30, 40, 50, 60, 70]);
});
