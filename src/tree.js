import { node } from './node.js';

export function tree(arr) {
	let newArr = arr.filter((item, index) => arr.indexOf(item) === index);
	newArr = newArr.sort((a, b) => a - b);
	let start = 0;
	let end = newArr.length - 1;
	let root = buildTree(newArr, start, end);

	return { root, show: () => prettyPrint(root) };
}

const buildTree = (arr, start, end) => {
	if (start > end) return null;

	let mid = Math.floor((start + end) / 2);

	const newNode = node(arr[mid]);
	newNode.left = buildTree(arr, start, mid - 1);
	newNode.right = buildTree(arr, mid + 1, end);

	return newNode;
};

const prettyPrint = (node, prefix = '', isLeft = true) => {
	if (node === null || node === undefined) {
		return;
	}

	prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
	console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
	prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};
