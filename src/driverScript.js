import { tree } from './tree.js';

const getRandomNumbers = (count, max = 100) => {
	return Array.from({ length: count }, () => Math.floor(Math.random() * max));
};

console.log('--- Initializing Tree ---');

const randomArr = getRandomNumbers(15);
const myTree = tree(randomArr);

console.log('It tree balanced? ', myTree.isBalanced());

console.log('\n--- Initial Traversals ---');
const printAll = (t) => {
	const level = [];
	t.levelOrderForEach((value) => level.push(value));
	const preOrder = [];
	t.preOrderForEach((value) => preOrder.push(value));
	const inOrder = [];
	t.inOrderForEach((value) => inOrder.push(value));
	const postOrder = [];
	t.postOrderForEach((value) => postOrder.push(value));

	console.log('Level Order:', level.join(', '));
	console.log('Pre Order:  ', preOrder.join(', '));
	console.log('Post Order: ', postOrder.join(', '));
	console.log('In Order:   ', inOrder.join(', '));
};

printAll(myTree);

console.log('\n--- Adding large numbers to unbalance ---');
myTree.insert(150);
myTree.insert(200);
myTree.insert(250);
myTree.insert(300);
myTree.insert(350);

console.log('Is tree balanced after inserts?', myTree.isBalanced());
console.log('\n--- Rebalancing Tree ---');
myTree.rebalance();

console.log('Is tree balanced after rebalance?', myTree.isBalanced());

console.log('\n--- Final Traversals ---');
printAll(myTree);

myTree.show();
